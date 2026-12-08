import {
  ConfirmSectionLabware,
  ConfirmSectionMutation,
  FindPlanDataQuery,
  LabwareFieldsFragment,
  LabwareFlaggedFieldsFragment,
  Maybe,
  PlanActionFieldsFragment
} from '../../types/sdk';
import { assign, createMachine, fromCallback, fromPromise } from 'xstate';
import { stanCore } from '../../lib/sdk';
import { LayoutPlan, PlannedSectionDetails, Source } from '../../lib/machines/layout/layoutContext';
import _ from 'lodash';
import { LabwareTypeName } from '../../types/stan';
import { ClientError } from 'graphql-request';
import { produce } from '../../dependencies/immer';
import { SectionNumberMode } from './SectioningConfirm';
import { buildSampleColors } from '../../lib/helpers/labwareHelper';
import { findPlannedActionBySlotAddresses } from './confirmLabware.machine';

type SectioningConfirmContext = {
  /**
   * The work number to associate with this confirm operation
   */
  workNumber: string;

  /**
   * The list of plans found after scanning in labware
   */
  plans: Array<FindPlanDataQuery>;

  /**
   * A list of deduped source labware derived from the plans
   */
  sourceLabware: Array<LabwareFlaggedFieldsFragment>;

  /**
   * A list of layout plans
   */
  layoutPlans: Array<LayoutPlan>;

  /**
   * The current list of ConfirmSectionLabware that will be sent to core with the confirmSection mutation.
   * It may not be always be valid e.g. section numbers yet to be filled in
   */
  confirmSectionLabware: Array<ConfirmSectionLabware>;

  /**
   * Created labwares returned from stan core after a confirmSection (if success)
   */
  confirmSectionResultLabwares: LabwareFieldsFragment[];

  /**
   * Numbering mode for section numbers - either auto or manual
   */
  sectionNumberMode: SectionNumberMode;

  /**
   * Map to store the highest section numbers for each source sample. Key is the source sample id
   */
  highestSectionNumbers: Map<number, number>;

  /**
   * Possible errors returned from stan core after a confirmSection request
   */
  requestError: Maybe<ClientError>;
};

type SectioningConfirmEvent =
  | { type: 'UPDATE_WORK_NUMBER'; workNumber: string }
  | {
      type: 'UPDATE_SECTION_NUMBERING_MODE';
      mode: SectionNumberMode;
    }
  | {
      type: 'UPDATE_SECTION_START_NUMBER';
      start: number;
      sourceBarcode: string;
    }
  | {
      type: 'UPDATE_SECTION_LAYOUT';
      layoutPlan: LayoutPlan;
    }
  | {
      type: 'UPDATE_SECTION_NUMBER';
      layoutPlan: LayoutPlan;
      addresses: Set<string>;
      sectionNumber: string;
    }
  | {
      type: 'UPDATE_PLANS';
      plans: Array<FindPlanDataQuery>;
    }
  | {
      type: 'UPDATE_CONFIRM_SECTION_LABWARE';
      confirmSectionLabware: ConfirmSectionLabware;
    }
  | { type: 'IS_VALID' }
  | { type: 'IS_INVALID' }
  | { type: 'CONFIRM' }
  | { type: 'xstate.done.actor.confirmSection'; output: ConfirmSectionMutation }
  | { type: 'xstate.error.actor.confirmSection'; error: ClientError }
  | {
      type: 'UPDATE_SECTION_THICKNESS';
      layoutPlan: LayoutPlan;
      addresses: Set<string>;
      sectionThickness: string;
    };

const isValidSectionLabware = (ctx: SectioningConfirmContext): boolean => {
  return ctx.confirmSectionLabware.every((csl) => {
    if (!csl.workNumber) return false;
    /**Check if plan has any Fetal waste labware and it has barcode information**/
    if (
      csl.cancelled ||
      ctx.layoutPlans.some(
        (layoutPlan) =>
          layoutPlan.destinationLabware.labwareType.name === LabwareTypeName.FETAL_WASTE_CONTAINER &&
          layoutPlan.destinationLabware.barcode === csl.barcode
      )
    )
      return true;

    /** Has every section got a section number? **/
    const validSectionNumber =
      csl.confirmSections?.every((cs) => cs.newSection && cs.newSection.trim().length > 0) ?? false;
    if (!validSectionNumber) return false;
    return true;
  });
};

export function createSectioningConfirmMachine() {
  return createMachine(
    {
      id: 'sectioningConfirm',
      types: {} as {
        context: SectioningConfirmContext;
        events: SectioningConfirmEvent;
      },
      context: {
        workNumber: '',
        plans: [],
        confirmSectionLabware: [],
        layoutPlans: [],
        sourceLabware: [],
        requestError: null,
        confirmSectionResultLabwares: [],
        sectionNumberMode: SectionNumberMode.Auto,
        highestSectionNumbers: new Map()
      },
      initial: 'ready',
      entry: ['assignSourceLabware'],
      states: {
        ready: {
          initial: 'invalid',
          on: {
            UPDATE_WORK_NUMBER: {
              target: 'validating',
              actions: 'assignWorkNumber'
            },
            UPDATE_PLANS: {
              target: 'validating',
              actions: ['assignPlans', 'assignSourceLabware', 'assignLayoutPlans', 'fillSectionNumbers']
            },
            UPDATE_CONFIRM_SECTION_LABWARE: {
              target: 'validating',
              actions: ['assignConfirmSectionLabware']
            },
            UPDATE_SECTION_LAYOUT: {
              target: 'validating',
              actions: ['updateSectionLayout', 'fillSectionNumbers']
            },
            UPDATE_SECTION_NUMBERING_MODE: {
              actions: ['assignSectionNumberMode', 'fillSectionNumbers']
            },
            UPDATE_SECTION_NUMBER: {
              actions: 'assignSectionNumber'
            },
            UPDATE_SECTION_THICKNESS: {
              actions: 'assignSectionThickness'
            }
          },
          states: {
            valid: {
              on: {
                CONFIRM: '#sectioningConfirm.confirming'
              }
            },
            invalid: {}
          }
        },
        validating: {
          invoke: {
            src: fromCallback(({ sendBack, input }) => {
              sendBack({ type: input.isValid ? 'IS_VALID' : 'IS_INVALID' });
            }),
            input: ({ context }) => {
              return { isValid: isValidSectionLabware(context) };
            },
            id: 'validateConfirmSectionLabware'
          },
          on: {
            IS_VALID: 'ready.valid',
            IS_INVALID: 'ready.invalid'
          }
        },
        confirming: {
          invoke: {
            src: fromPromise(({ input }) =>
              stanCore.ConfirmSection({
                request: {
                  ...input
                }
              })
            ),
            input: ({ context }) => ({
              labware: context.confirmSectionLabware
            }),
            id: 'confirmSection',
            onDone: {
              target: 'confirmed',
              actions: 'assignConfirmSectionResults'
            },
            onError: {
              target: 'ready.valid',
              actions: 'assignRequestError'
            }
          }
        },
        confirmed: {
          type: 'final'
        }
      }
    },
    {
      actions: {
        assignConfirmSectionLabware: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_CONFIRM_SECTION_LABWARE') return context;
          const cslIndex = context.confirmSectionLabware.findIndex(
            (csl) => csl.barcode === event.confirmSectionLabware.barcode
          );
          let confirmLabware = event.confirmSectionLabware;
          /**
           When the request is submitted for fetal waste labware, It needs to be sent with
           a ConfirmSection that has a destination address and a sample id,
           but no "newSection", since it has no section number.
           **/
          if (
            context.layoutPlans.some(
              (plan) =>
                plan.destinationLabware.labwareType.name === LabwareTypeName.FETAL_WASTE_CONTAINER &&
                plan.destinationLabware.barcode === event.confirmSectionLabware.barcode
            )
          ) {
            confirmLabware = {
              ...event.confirmSectionLabware,
              confirmSections: event.confirmSectionLabware.confirmSections
                ? event.confirmSectionLabware.confirmSections.map((cs) => {
                    return {
                      sampleId: cs.sampleId,
                      destinationAddresses: cs.destinationAddresses,
                      thickness: cs.thickness
                    };
                  })
                : []
            };
          }

          return produce(context, (draft) => {
            if (cslIndex > -1) {
              draft.confirmSectionLabware[cslIndex] = confirmLabware;
            } else {
              draft.confirmSectionLabware.push(confirmLabware);
            }
          });
        }),
        assignLayoutPlans: assign(({ context }) => {
          /**Remove deleted plans**/
          let updatedLayoutPlans = context.layoutPlans.filter((lp) =>
            Array.from(context.plans.values()).some(
              (plan) => plan.planData.destination.barcode === lp.destinationLabware.barcode
            )
          );
          /**Get newly added plans**/
          const addedPlans = context.plans.filter(
            (plan) =>
              !context.layoutPlans.some((lp) => plan.planData.destination.barcode === lp.destinationLabware.barcode)
          );
          /**New plans are added, so create LayoutPlan for all new plans and add to the list*/
          if (addedPlans.length > 0) {
            /**Create the layoutPlans for all newly added plans**/
            // Colour by all the labware the plans came with, including labware
            // removed on the Plan page, so each sample keeps its Plan page colour
            const allSourceLabware = _(context.plans)
              .flatMap((plan) => plan.planData.sources)
              .uniqBy((source) => source.barcode)
              .value();
            const layoutPlans = buildLayoutPlans(addedPlans, allSourceLabware);
            updatedLayoutPlans = [...updatedLayoutPlans, ...layoutPlans];
          }
          return produce(context, (draft) => {
            draft.layoutPlans = updatedLayoutPlans;
          });
        }),
        updateSectionLayout: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_SECTION_LAYOUT') {
            return context;
          }
          return produce(context, (draft) => {
            /**Find the layoutPlan in the list whose section info is changed*/
            const planInContext = draft.layoutPlans.find(
              (plan) => plan.destinationLabware.barcode === event.layoutPlan.destinationLabware.barcode!
            );
            if (planInContext) {
              planInContext.plannedActions = event.layoutPlan.plannedActions;
            }
          });
        }),
        assignSectionNumber: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_SECTION_NUMBER') {
            return context;
          }
          return produce(context, (draft) => {
            /**Section number is changed externally in this plan, so update that in the layoutPlan in context**/
            const planInContext = draft.layoutPlans.find(
              (plan) => plan.destinationLabware.barcode === event.layoutPlan.destinationLabware.barcode!
            );
            if (planInContext) {
              const plannedActions = findPlannedActionBySlotAddresses(planInContext.plannedActions, event.addresses);
              plannedActions.map((pa) => (pa.source.newSection = event.sectionNumber));
            }
          });
        }),
        assignSectionThickness: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_SECTION_THICKNESS') {
            return context;
          }
          return produce(context, (draft) => {
            const planInContext = draft.layoutPlans.find(
              (plan) => plan.destinationLabware.barcode === event.layoutPlan.destinationLabware.barcode!
            );
            if (planInContext) {
              const plannedActions = findPlannedActionBySlotAddresses(planInContext.plannedActions, event.addresses);
              plannedActions.map((pa) => (pa.source.sampleThickness = event.sectionThickness));
            }
          });
        }),
        assignPlans: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_PLANS') return context;
          /**
           * If a layoutPlan has been removed, make sure to also remove the ConfirmSectionLabware for that layoutPlan
           */
          const destinationBarcodes = new Set(event.plans.map((plan) => plan.planData.destination.barcode));

          const confirmSectionLabware = context.confirmSectionLabware.filter((csl) =>
            destinationBarcodes.has(csl.barcode)
          );
          return { ...context, confirmSectionLabware, plans: event.plans };
        }),

        assignSectionNumberMode: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_SECTION_NUMBERING_MODE') return context;
          return { ...context, sectionNumberMode: event.mode };
        }),

        assignSourceLabware: assign(({ context }) => {
          //As this is controls the source table in the UI, and the planning page is passing all the scanned labware
          //even the deleted ones, we need to filter by the ones that are been actually used.
          const usedSourceLabwareIds = [
            ...new Set(
              context.plans.flatMap((plan) => plan.planData.plan.planActions.flatMap((pa) => pa.source.labwareId))
            )
          ];
          return produce(context, (draft) => {
            draft.sourceLabware = _(draft.plans)
              .flatMap((plan) => plan.planData.sources)
              .uniqBy((source) => source.barcode)
              .value()
              .filter((source) => usedSourceLabwareIds.includes(source.id));

            //Set all highest section numbers for all source labware
            draft.plans
              .flatMap((plan) => plan.planData.sources)
              .flatMap((labware) => labware.slots)
              .flatMap((slot) => slot.samples)
              .forEach((sample) => {
                const highestSection = sample.blockHighestSection;
                if (highestSection !== undefined && highestSection !== null) {
                  const existing = draft.highestSectionNumbers.get(sample.id);
                  if (existing === undefined || highestSection > existing) {
                    draft.highestSectionNumbers.set(sample.id, highestSection);
                  }
                }
              });
          });
        }),

        assignRequestError: assign(({ context, event }) => {
          if (event.type !== 'xstate.error.actor.confirmSection') return context;
          return { ...context, requestError: event.error };
        }),

        assignWorkNumber: assign(({ context, event }) => {
          if (event.type !== 'UPDATE_WORK_NUMBER') return context;
          return produce(context, (draft) => {
            draft.workNumber = event.workNumber;
            draft.confirmSectionLabware = draft.confirmSectionLabware.map((csl) => ({
              ...csl,
              workNumber: event.workNumber
            }));
          });
        }),
        assignConfirmSectionResults: assign(({ context, event }) => {
          if (event.type !== 'xstate.done.actor.confirmSection') return context;
          return {
            ...context,
            confirmSectionResultLabwares: event.output.confirmSection.labware.filter((lw) => !lw.discarded)
          };
        }),

        fillSectionNumbers: assign(({ context, event }) => {
          const updateSectionNumber: boolean =
            ((event.type === 'UPDATE_PLANS' || event.type === 'UPDATE_SECTION_LAYOUT') &&
              context.sectionNumberMode === SectionNumberMode.Auto) ||
            event.type === 'UPDATE_SECTION_NUMBERING_MODE';
          if (updateSectionNumber) {
            return produce(context, (draft) => {
              fillInSectionNumbersInLayoutPlan(
                draft.sectionNumberMode,
                draft.layoutPlans,
                draft.highestSectionNumbers,
                draft.confirmSectionLabware.filter((csl) => csl.cancelled).map((item) => item.barcode)
              );
            });
          }
          return context;
        })
      }
    }
  );
}

/***
 * This function fills in section numbers for all given layout Plans.
 * The filling rules are
 * 1) If fill mode is 'Manual' all sections will be filled with zeros
 * 2) If the fill mode is 'AUTO',all section numbers will be filled with numbers incrementally starting from
 *    the highest section number (stored in highestSectionMap mapped to it's  the source sample id barcode in highestSectionMap)
 * 3) First the Tubes will be numbered, followed by other labware in the order they are kept in the list.
 * 4) For slides, the numbering will be column-wise for example: proceed down first column, then down second etc
 * 5) Tubes, if cancelled will be filled with 0, if cancelled, even in 'Auto' mode.
 *
 * @param fillMode 'Auto' or 'Manual'
 * @param layoutPlanMap List of layoutPlans
 * @param highestSectionNumberMap  Highest section number for each source labware.
 *                                 Key is the source sample id and value is the highest section number
 *                                 For 'Auto' the numbering starts from this value
 * @param cancelledBarcodes Barcodes corresponding to cancelled layout
 */
function fillInSectionNumbersInLayoutPlan(
  fillMode: SectionNumberMode,
  layoutPlans: Array<LayoutPlan>,
  highestSectionNumberMap: Map<number, number>,
  cancelledBarcodes: Array<string>
) {
  /**Auto filling of section numbers**/
  if (fillMode === SectionNumberMode.Auto) {
    let lastSectionNumbers: Map<number, number> = new Map();
    //copy all highest section numbers, so as to avoid changing context values
    Array.from(highestSectionNumberMap.entries()).map(([key, val]) => lastSectionNumbers.set(key, val));
    /**First fill in section numbers for TUBES**/
    layoutPlans.forEach((plan) => {
      if (plan.destinationLabware.labwareType.name === LabwareTypeName.TUBE) {
        autoFillSectionNumbers(
          plan,
          /** Tubes, if cancelled will be filled with 0, if cancelled, even in 'Auto' mode**/
          !cancelledBarcodes.some((barcode) => barcode === plan.destinationLabware.barcode),
          lastSectionNumbers
        );
      } else if (plan.destinationLabware.labwareType.name !== LabwareTypeName.FETAL_WASTE_CONTAINER) {
        autoFillSectionNumbers(plan, true, lastSectionNumbers);
      }
    });
  } else {
    /**Manual filling, so fill all section numbers with default value 0 **/
    layoutPlans.forEach((plan) => {
      autoFillSectionNumbers(plan, false);
    });
  }
}
function autoFillSectionNumbers(layoutPlan: LayoutPlan, incrementFill: boolean, startNumbers?: Map<number, number>) {
  /**Get slots column wise to fill the section numbers**/
  layoutPlan.plannedActions.forEach((plan, planIndex) => {
    let newSectionNum = 0;
    if (startNumbers && startNumbers.has(plan.source.sampleId) && incrementFill) {
      //Get the highest section number of the source labware for this section
      const highestSectionNumber = startNumbers.get(plan.source.sampleId)!;
      if (plan.sectioningOrder) {
        newSectionNum = highestSectionNumber + plan.sectioningOrder;
      } else {
        newSectionNum = highestSectionNumber + 1;
        //Store the current highest section number so that it will be incremental for next section
        startNumbers.set(plan.source.sampleId, newSectionNum);
      }
    }
    plan.source.newSection = String(newSectionNum);
    //Mutate the layoutPlan so that the child will be notified of this change and the changes will be rendered
    layoutPlan.plannedActions[planIndex] = { ...plan };
  });
}

/**
 * Finds the planned action whose destination address matches the given address.
 *
 * @param plannedActions - The list of planned actions to search through.
 * @param groupAddresses - The destination slot address to match.
 * @returns The matching PlanAction if found, otherwise undefined.
 */
const findPlanActionByDestinationAddress = (
  plannedActions: Array<PlanActionFieldsFragment>,
  groupAddresses: Array<string>
) => {
  return plannedActions.filter((pa) => groupAddresses.includes(pa.destination.address));
};
/**
 * Convert the structure that comes back from core into lists of {@link LayoutPlan LayoutPlans}
 *
 * @param plans the list of plans to confirm
 * @param sourceLabwares the list of all source labware
 */
function buildLayoutPlans(plans: Array<FindPlanDataQuery>, sourceLabwares: Array<LabwareFlaggedFieldsFragment>) {
  const sampleColors = buildSampleColors(sourceLabwares);
  const layoutPlans: Array<LayoutPlan> = plans.map((plan) => {
    const plannedSectionGroups: Record<string, PlannedSectionDetails> = {};
    const sources: Array<Source> = [];
    let sectionGroupId = 1;
    plan.planData.groups.forEach((group) => {
      const plannedActions = findPlanActionByDestinationAddress(plan.planData.plan.planActions, group);
      plannedActions.forEach((planned) => {
        let source: Source = {
          sampleId: planned.source.samples[0].id, // we only support single sample sources for sectioning,
          newSection: planned.newSection ?? '',
          sampleThickness: planned.sampleThickness?.toString(),
          labware: plan.planData.sources.find((lw) => lw.id === planned.source.labwareId)!,
          tissue: planned.source.samples[0].tissue
        };
        sources.push(source);
        const key = `${planned.source.samples[0].id}-${planned.sectioningOrder}`;
        plannedSectionGroups[key] ??= {
          sectioningOrder: planned.sectioningOrder ?? undefined,
          addresses: new Set<string>(group),
          source,
          sectionGroupId: sectionGroupId++
        };
      });
    });
    return {
      destinationLabware: plan.planData.destination,
      sampleColors,
      sources: sources,
      plannedActions: Object.values(plannedSectionGroups),
      operationType: 'sectioning'
    };
  });
  return layoutPlans;
}
