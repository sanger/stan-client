import React, { useContext } from 'react';
import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useLoaderData, useNavigate } from 'react-router-dom';
import { useMachine } from '@xstate/react';
import { fromPromise } from 'xstate';
import {
  CommentFieldsFragment,
  LabwareFieldsFragment,
  LabwareFlaggedFieldsFragment,
  QcLabwareRequest,
  RecordQcLabwareMutation
} from '../types/sdk';
import { StanCoreContext } from '../lib/sdk';
import createFormMachine from '../lib/machines/form/formMachine';
import AppShell from '../components/AppShell';
import Warning from '../components/notifications/Warning';
import { motion } from '../dependencies/motion';
import variants from '../lib/motionVariants';
import Heading from '../components/Heading';
import LabwareScanner from '../components/labwareScanner/LabwareScanner';
import LabwareScanPanel from '../components/labwareScanPanel/LabwareScanPanel';
import labwareColumns from '../components/dataTableColumns/labwareColumns';
import WorkNumberSelect from '../components/WorkNumberSelect';
import CustomReactSelect from '../components/forms/CustomReactSelect';
import { selectOptionValues } from '../components/forms';
import FormikInput, { FormikCheckbox } from '../components/forms/Input';
import BlueButton from '../components/buttons/BlueButton';
import WhiteButton from '../components/buttons/WhiteButton';
import OperationCompleteModal from '../components/modal/OperationCompleteModal';
import { createSessionStorageForLabwareAwaiting, getCurrentDateTime } from '../types/stan';

type AteraRunQCLabware = {
  labware: LabwareFlaggedFieldsFragment;
  /**The run names recorded on the labware, to choose the run from**/
  runNames: string[];
};

export type AteraRunQCFormValues = {
  workNumber: string;
  runName: string;
  completion: string;
  terminated: boolean;
  /**The selects keep ids as strings**/
  commentIds: string[];
  labware: Array<AteraRunQCLabware>;
};

/**The run names recorded on every scanned labware**/
const commonRunNames = (labware: Array<AteraRunQCLabware>): string[] =>
  labware.length === 0
    ? []
    : labware.slice(1).reduce((names, lw) => names.filter((name) => lw.runNames.includes(name)), labware[0].runNames);

/**Changes the scanned labware, clearing the run name if they no longer all share it**/
const withLabware = (prev: AteraRunQCFormValues, labware: Array<AteraRunQCLabware>): AteraRunQCFormValues => ({
  ...prev,
  labware,
  runName: commonRunNames(labware).includes(prev.runName) ? prev.runName : ''
});

const AteraRunQC = () => {
  const comments = useLoaderData() as CommentFieldsFragment[];
  const navigate = useNavigate();
  const stanCore = useContext(StanCoreContext);
  const formMachine = React.useMemo(() => {
    return createFormMachine<QcLabwareRequest, RecordQcLabwareMutation>().provide({
      actors: {
        submitForm: fromPromise(({ input }) => {
          if (input.event.type !== 'SUBMIT_FORM') return Promise.reject();
          return stanCore.RecordQCLabware({
            request: { ...input.event.values }
          });
        })
      }
    });
  }, [stanCore]);
  const [current, send] = useMachine(formMachine);
  const { serverError, submissionResult } = current.context;

  const currentTime = getCurrentDateTime();

  const formInitialValues: AteraRunQCFormValues = {
    workNumber: '',
    runName: '',
    completion: currentTime,
    terminated: false,
    commentIds: [],
    labware: []
  };

  const validationSchema = Yup.object().shape({
    workNumber: Yup.string().required().label('SGP Number'),
    runName: Yup.string().required().label('Run Name'),
    completion: Yup.date()
      .max(currentTime, 'Please select a date and time on or before current time')
      .required('Completion time is a required field')
      .label('Completion Time'),
    terminated: Yup.boolean(),
    commentIds: Yup.array().of(Yup.string()),
    labware: Yup.array().min(1)
  });

  return (
    <AppShell>
      <AppShell.Header>
        <AppShell.Title>Atera Run QC</AppShell.Title>
      </AppShell.Header>
      <AppShell.Main>
        <div className="max-w-screen-xl mx-auto">
          <div className={'flex flex-col space-y-6'}>
            {serverError && <Warning error={serverError} />}
            <Formik<AteraRunQCFormValues>
              initialValues={formInitialValues}
              validationSchema={validationSchema}
              onSubmit={async (values) => {
                send({
                  type: 'SUBMIT_FORM',
                  values: {
                    operationType: 'Atera run QC',
                    terminated: values.terminated,
                    //The run details apply to all labware
                    labware: values.labware.map((lw) => ({
                      barcode: lw.labware.barcode,
                      workNumber: values.workNumber,
                      runName: values.runName,
                      // Stan-core's graphql schema describes the format of a timestamp as yyyy-mm-dd HH:MM:SS
                      completion: values.completion.replace('T', ' ') + ':00',
                      comments: values.commentIds.map((commentId) => Number(commentId))
                    }))
                  }
                });
              }}
            >
              {({ values, setValues, isValid }) => {
                const sharedRunNames = commonRunNames(values.labware);
                return (
                  <Form>
                    <motion.div variants={variants.fadeInWithLift} className="space-y-4 mb-6">
                      <Heading level={3}>Labware</Heading>
                      <LabwareScanner
                        limit={4}
                        enableFlaggedLabwareCheck
                        labwareCheckFunction={async (_labwares, foundLabware) => {
                          try {
                            const [{ opExists }, { runNames }] = await Promise.all([
                              stanCore.FindIfOpExists({ operationType: 'Atera run', barcode: foundLabware.barcode }),
                              stanCore.GetRunNames({ barcode: foundLabware.barcode })
                            ]);
                            if (!opExists) {
                              return [`No Atera Run recorded for ${foundLabware.barcode}.`];
                            }
                            await setValues((prev) =>
                              withLabware(prev, [...prev.labware, { labware: foundLabware, runNames }])
                            );
                            return [];
                          } catch {
                            return [`There was an error fetching the runs for ${foundLabware.barcode}.`];
                          }
                        }}
                        onRemove={async (labware) => {
                          await setValues((prev) =>
                            withLabware(
                              prev,
                              prev.labware.filter((lw) => lw.labware.barcode !== labware.barcode)
                            )
                          );
                        }}
                      >
                        <LabwareScanPanel columns={[labwareColumns.barcode()]} />
                      </LabwareScanner>
                    </motion.div>
                    {values.labware.length > 0 && (
                      <motion.div variants={variants.fadeInWithLift} className="space-y-4 py-4">
                        <Heading level={3}>Run Details</Heading>
                        {sharedRunNames.length === 0 && (
                          <Warning
                            message={'The scanned labware have no run name in common, so they are not from one run.'}
                          />
                        )}
                        <div className="grid grid-cols-3 gap-x-6 mt-2 pt-4">
                          <WorkNumberSelect
                            label={'SGP Number'}
                            name={'workNumber'}
                            dataTestId={'workNumber'}
                            workNumber={values.workNumber}
                          />
                          <CustomReactSelect
                            label={'Run Name'}
                            name={'runName'}
                            dataTestId={'runName'}
                            emptyOption={true}
                            options={sharedRunNames.map((runName) => ({ value: runName, label: runName }))}
                            value={values.runName}
                          />
                          <FormikInput
                            label={'Completion Time'}
                            data-testid={'completion'}
                            type="datetime-local"
                            name={'completion'}
                            max={currentTime}
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-x-6 mt-2 pt-4">
                          <div className="col-span-2">
                            <CustomReactSelect
                              label={'Comments'}
                              name={'commentIds'}
                              dataTestId={'comments'}
                              options={selectOptionValues(comments, 'text', 'id')}
                              isMulti={true}
                              value={values.commentIds}
                            />
                          </div>
                          <FormikCheckbox label={'Run terminated early'} name="terminated" dataTestId={'terminated'} />
                        </div>
                        <div className={'sm:flex mt-4 sm:flex-row justify-end'}>
                          <BlueButton type="submit" disabled={!isValid}>
                            Save
                          </BlueButton>
                        </div>
                      </motion.div>
                    )}
                    <OperationCompleteModal
                      show={submissionResult !== undefined}
                      message={'Atera Run QC recorded on all labware'}
                      additionalButtons={
                        <WhiteButton
                          type="button"
                          style={{ marginLeft: 'auto' }}
                          className="w-full text-base md:ml-0 sm:ml-3 sm:w-auto sm:text:sm"
                          onClick={() => {
                            createSessionStorageForLabwareAwaiting(
                              values.labware.map((lw) => lw.labware as LabwareFieldsFragment)
                            );
                            navigate('/store');
                          }}
                        >
                          Store
                        </WhiteButton>
                      }
                    >
                      <p>
                        If you wish to start the process again, click the "Reset Form" button. Otherwise you can return
                        to the Home screen.
                      </p>
                    </OperationCompleteModal>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </div>
      </AppShell.Main>
    </AppShell>
  );
};

export default AteraRunQC;
