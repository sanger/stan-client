import React, { useCallback, useEffect, useMemo, useReducer, JSX } from 'react';
import { LabwareFlaggedFieldsFragment, LabwareTypeFieldsFragment } from '../../types/sdk';
import { uniqueId } from 'lodash';
import BlueButton from '../buttons/BlueButton';
import { LabwareTypeName, NewFlaggedLabwareLayout } from '../../types/stan';
import { castDraft, produce } from '../../dependencies/immer';
import { customLayoutLabwareFactory, unregisteredLabwareFactory } from '../../lib/factories/labwareFactory';
import LabwareScanner from '../labwareScanner/LabwareScanner';
import { buildSampleColors, isCustomSizeLabwareType } from '../../lib/helpers/labwareHelper';
import Heading from '../Heading';
import { getNumberOfDaysBetween } from '../../lib/helpers';
import Warning from '../notifications/Warning';
import { useScrollToRef } from '../../lib/hooks';
import { RemoveLabwareConfig, SourceTable, SourceTableColumnsConfig } from './SourceTable';

/**
 * The props passed to the Planner component
 * M represents the mutation object passed to the planner if 'Create Labware' is supported within each plan, otherwise null
 */
type PlannerProps<M> = {
  /**
   * The labware type to be created when "Add Labware" is clicked
   */
  selectedLabwareType: LabwareTypeFieldsFragment | undefined;

  /**
   * The number of labwares to be created when "Add Labware" is clicked
   */
  numPlansToCreate?: number;

  sectionThickness?: number;

  /***
   * Is only a single source labware allowed?
   */
  singleSourceAllowed?: boolean;
  /**
   *Callback to render the plan layouts created. This allows to customise the plan layout depending on the context it is called.
   */
  buildPlanLayouts: (
    layout: Map<string, { labware: NewFlaggedLabwareLayout; sectionThickness?: number }>, //All layouts created
    sourceLabware: LabwareFlaggedFieldsFragment[],
    sampleColors: Map<number, string>,
    deleteAction: (cid: string) => void,
    confirmAction?: (cid: string, plan: M) => void,
    scrollRef?: React.MutableRefObject<HTMLDivElement | null>
  ) => JSX.Element;

  // Holds columns config of the SourceTable component as requires different columns for different pages.
  // removeLabware's callback is supplied by Planner itself, so callers only configure its appearance/eligibility.
  sourceTableConfig?: Omit<SourceTableColumnsConfig, 'removeLabware'> & {
    removeLabware?: Omit<RemoveLabwareConfig, 'callback'>;
  };

  /**
   * Callback to render the component to display configuration setting to add a labware plan.
   */
  buildPlanCreationSettings: () => JSX.Element;

  /**
   * The operation the user is planning for , if any. Will be sent to core in the plan request.
   */
  operationType?: 'Section';

  /**
   * Called when a plan is added or removed from the {@link Planner}. Note that once complete, plans can not be
   * removed.
   */
  onPlanChanged?: (props: PlanChangedProps<M>) => void;

  /**
   * Only available for multiple sample labware types, the user can define the block number of row on the fly, default to 1
   */
  selectedLabwareNumRows?: number;
  /**
   * Only available for multiple sample labware types, the user can define the block number of columns on the fly, default to 1
   */
  selectedLabwareNumColumns?: number;
};

/**
 * The information send in the callback when we notify the parent about any change in plan layouts created
 */
export type PlanChangedProps<M> = {
  numberOfPlans: number;
  completedPlans: Array<M>;
  sourceLabware: Array<LabwareFlaggedFieldsFragment>;
  layoutPlans: Map<string, { labware: NewFlaggedLabwareLayout; sectionThickness: number }>;
};

/**
 * State which represents the current status of planning operation
 */

type PlannerState<M> = {
  /**
   * All labware scanned by the user, including labware that has been removed from
   * the source labware list.
   *
   * Keeping track of all scanned labware can improve the application's performance
   * by avoiding unnecessary Core API calls to retrieve labware that was previously
   * used in a plan. For example, when complete a plan (finish planning and create the labware) and then
   * delete a source used in that labware, a users can remove source labware at any time,
   * so retaining the scanned labware avoids fetching it again when moving to the confirm page.
   */
  allScannedLabware: Array<LabwareFlaggedFieldsFragment>;
  /**
   * Labware scanned in by the user
   */
  sourceLabware: Array<LabwareFlaggedFieldsFragment>;

  /**
   * Map of client ID to labware
   */
  labwarePlans: Map<string, { labware: NewFlaggedLabwareLayout; sectionThickness: number }>;

  /**
   * Map of client ID to completed plans
   */
  completedPlans: Map<string, M>;

  /**
   * Tracks whether the "Add Labware" button is currently disabled
   */
  isAddLabwareButtonDisabled: boolean;
};

const initialState = {
  allScannedLabware: [],
  sourceLabware: [],
  labwarePlans: new Map(),
  completedPlans: new Map(),
  isAddLabwareButtonDisabled: true
};

type Action<M> =
  | { type: 'ADD_SOURCE_LABWARE'; labware: LabwareFlaggedFieldsFragment }
  | { type: 'SET_SOURCE_LABWARE'; labware: Array<LabwareFlaggedFieldsFragment> }
  | {
      type: 'ADD_LABWARE_PLAN';
      labwareLayout: NewFlaggedLabwareLayout;
      numLabwareAdd: number;
      sectionThickness: number;
      numColumns: number;
      numRows: number;
    }
  | { type: 'REMOVE_LABWARE_PLAN'; cid: string }
  | { type: 'PLAN_COMPLETE'; cid: string; plan: M };

const FETAL_STORAGE_WEEKS = 12;

function reducer<M>(state: PlannerState<M>, action: Action<M>): PlannerState<M> {
  return produce(state, (draft) => {
    switch (action.type) {
      case 'ADD_SOURCE_LABWARE':
        draft.allScannedLabware.push(action.labware);
        break;
      case 'SET_SOURCE_LABWARE':
        draft.sourceLabware = action.labware;
        draft.isAddLabwareButtonDisabled = action.labware.length === 0;
        break;

      case 'ADD_LABWARE_PLAN': {
        for (let indx = 0; indx < action.numLabwareAdd; indx++) {
          draft.labwarePlans.set(uniqueId('labware_plan_'), {
            labware: action.labwareLayout,
            sectionThickness: action.sectionThickness
          });
        }
        break;
      }

      case 'REMOVE_LABWARE_PLAN':
        draft.labwarePlans.delete(action.cid);
        break;

      case 'PLAN_COMPLETE':
        draft.completedPlans.set(action.cid, castDraft(action.plan));
        break;

      default:
        return draft;
    }
  });
}

/**
 *Component to display the planning operation
 */
export default function Planner<M>({
  selectedLabwareType,
  numPlansToCreate,
  selectedLabwareNumColumns,
  selectedLabwareNumRows,
  onPlanChanged,
  singleSourceAllowed,
  buildPlanLayouts,
  buildPlanCreationSettings,
  sectionThickness,
  sourceTableConfig
}: PlannerProps<M>) {
  const [state, dispatch] = useReducer(reducer, initialState);

  /**
   * Ref for the latest labware plan so it can be scrolled to when added to the page
   */
  const [scrollRef, scrollToRef] = useScrollToRef();

  /** Whenever any of the labware plans are added, removed, or completed,
   call the passed in onPlanChanged callback**/
  useEffect(() => {
    if (!onPlanChanged) {
      return;
    }
    onPlanChanged({
      completedPlans: Array.from(state.completedPlans.values()) as M[],
      //This is used to pass data from the sectioning planning to confirm page
      // We need to pass all the scanned labware in case of one used source is been deleted
      sourceLabware: state.allScannedLabware,
      numberOfPlans: state.labwarePlans.size,
      layoutPlans: state.labwarePlans
    });
  }, [state.labwarePlans, state.completedPlans, state.allScannedLabware, onPlanChanged]);
  /**
   * Handler for LabwareScanner's onChange event
   */
  const onLabwareScannerChange = useCallback(
    (labware: Array<LabwareFlaggedFieldsFragment>) => {
      dispatch({ type: 'SET_SOURCE_LABWARE', labware: labware });
    },
    [dispatch]
  );

  const onAddLabware = useCallback(
    (labware: LabwareFlaggedFieldsFragment) => {
      dispatch({ type: 'ADD_SOURCE_LABWARE', labware: labware });
    },
    [dispatch]
  );

  const selectedLabwareLayout = useMemo(() => {
    if (!selectedLabwareType) {
      return;
    }
    if (isCustomSizeLabwareType(selectedLabwareType.name as LabwareTypeName)) {
      return customLayoutLabwareFactory(
        selectedLabwareType.name as LabwareTypeName,
        selectedLabwareNumColumns!,
        selectedLabwareNumRows!
      ).build() as NewFlaggedLabwareLayout;
    }
    return unregisteredLabwareFactory.build(
      {},
      {
        associations: {
          labwareType: selectedLabwareType
        }
      }
    ) as NewFlaggedLabwareLayout;
  }, [selectedLabwareNumColumns, selectedLabwareNumRows, selectedLabwareType]);

  /**
   * Handler for when the "Add Labware" button is clicked
   */
  const onAddLabwareClick = useCallback(() => {
    if (!selectedLabwareLayout) {
      return;
    }
    dispatch({
      type: 'ADD_LABWARE_PLAN',
      labwareLayout: selectedLabwareLayout,
      numLabwareAdd: numPlansToCreate ?? 1,
      sectionThickness: sectionThickness ?? 0.5,
      numColumns: selectedLabwareNumColumns ?? selectedLabwareLayout.numColumns,
      numRows: selectedLabwareNumRows ?? selectedLabwareLayout.numRows
    });
    scrollToRef();
  }, [
    selectedLabwareLayout,
    numPlansToCreate,
    dispatch,
    scrollToRef,
    sectionThickness,
    selectedLabwareNumColumns,
    selectedLabwareNumRows
  ]);

  /**
   * Handler for the onDeleteButtonClick event of a LabwarePlan
   */
  const onLabwarePlanDelete = useCallback(
    (cid: string) => {
      dispatch({ type: 'REMOVE_LABWARE_PLAN', cid });
    },
    [dispatch]
  );

  /**
   * Handler for when a labware plan is completed
   */
  const onLabwarePlanComplete = useCallback(
    (cid: string, plan: M) => dispatch({ type: 'PLAN_COMPLETE', cid, plan }),
    [dispatch]
  );

  /**
   * A map of sample ID to Tailwind CSS colours.
   * Used by various components to keep the same samples the same colours within different components.
   * Built from all scanned labware, in scan order, so a sample keeps its
   * colour when other labware is removed.
   */
  const sampleColors: Map<number, string> = React.useMemo(() => {
    return buildSampleColors(state.allScannedLabware);
  }, [state.allScannedLabware]);

  /**
   *  Find all labwares having fetal waste samples with collection date less than 12 weeks after scanning
   */
  const fetalSampleWarningLabware = React.useMemo(
    () =>
      state.sourceLabware.filter(
        (lw) =>
          lw.slots.find(
            (slot) =>
              slot.samples.find((sample) => {
                const numDays =
                  sample.tissue.collectionDate &&
                  getNumberOfDaysBetween(sample.tissue.collectionDate, new Date().toDateString());
                return numDays && numDays < FETAL_STORAGE_WEEKS * 7;
              }) !== undefined
          ) !== undefined
      ),
    [state.sourceLabware]
  );

  return (
    <div className="space-y-10">
      <Heading level={3}>Source Labware</Heading>
      <LabwareScanner
        locked={singleSourceAllowed && state.sourceLabware.length === 1}
        onChange={onLabwareScannerChange}
        onAdd={onAddLabware}
        enableFlaggedLabwareCheck
      >
        {({ removeLabware: unscanLabware }) => (
          <SourceTable
            sourceLabware={state.sourceLabware}
            columnTableConfig={{
              ...sourceTableConfig,
              removeLabware: {
                ...sourceTableConfig?.removeLabware,
                callback: unscanLabware
              }
            }}
          />
        )}
      </LabwareScanner>
      {fetalSampleWarningLabware.length > 0 && (
        <Warning
          message={`The labware ${fetalSampleWarningLabware.map((lw) => lw.barcode).join(',')} ${
            fetalSampleWarningLabware.length > 1 ? ' have' : ' has'
          } fetal waste samples collected less than ${FETAL_STORAGE_WEEKS} weeks ago. Please keep the fetal waste for ${FETAL_STORAGE_WEEKS} weeks.`}
        />
      )}

      {/**Render plans using the callback method (passed as props) so that it will be done by the parent component**/}
      {buildPlanLayouts(
        state.labwarePlans,
        state.sourceLabware,
        sampleColors,
        onLabwarePlanDelete,
        onLabwarePlanComplete,
        scrollRef
      )}
      <div ref={scrollRef} className="my-4 max-w-2xl mx-auto p-2 rounded-md bg-gray-100">
        <p className="my-3 text-gray-800 text-sm text-center leading-normal">
          Once <span className="font-bold text-gray-900">all source labware</span> has been scanned, select a type of
          labware to plan layouts:
        </p>
        <div className="flex flex-col items-center justify-center space-y-4">
          {
            /**Render plan creation settings panel using the callback method (passed as props) so that it will be done by the parent component **/
            buildPlanCreationSettings()
          }
          <div className={'flex w-full justify-end shrink-0 border-t-2 border-gray-200 py-2'}>
            <BlueButton
              id="#addLabware"
              onClick={onAddLabwareClick}
              className="whitespace-nowrap"
              disabled={state.isAddLabwareButtonDisabled}
              action={'primary'}
              type={'button'}
            >
              + Add Labware
            </BlueButton>
          </div>
        </div>
      </div>
    </div>
  );
}
