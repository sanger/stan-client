import React, { useContext } from 'react';
import { Form, Formik } from 'formik';
import { LabwareFlaggedFieldsFragment } from '../types/sdk';
import { StanCoreContext } from '../lib/sdk';
import AppShell from '../components/AppShell';
import { motion } from '../dependencies/motion';
import variants from '../lib/motionVariants';
import Heading from '../components/Heading';
import LabwareScanner from '../components/labwareScanner/LabwareScanner';
import LabwareScanPanel from '../components/labwareScanPanel/LabwareScanPanel';
import labwareColumns from '../components/dataTableColumns/labwareColumns';

type AteraRunQCLabware = {
  labware: LabwareFlaggedFieldsFragment;
  /**The run names recorded on the labware, to choose the run from**/
  runNames: string[];
};

export type AteraRunQCFormValues = {
  labware: Array<AteraRunQCLabware>;
};

const formInitialValues: AteraRunQCFormValues = {
  labware: []
};

const AteraRunQC = () => {
  const stanCore = useContext(StanCoreContext);

  return (
    <AppShell>
      <AppShell.Header>
        <AppShell.Title>Atera Run QC</AppShell.Title>
      </AppShell.Header>
      <AppShell.Main>
        <div className="max-w-screen-xl mx-auto">
          <div className={'flex flex-col space-y-6'}>
            <Formik<AteraRunQCFormValues> initialValues={formInitialValues} onSubmit={() => {}}>
              {({ setValues }) => (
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
                          await setValues((prev) => ({
                            ...prev,
                            labware: [...prev.labware, { labware: foundLabware, runNames }]
                          }));
                          return [];
                        } catch {
                          return [`There was an error fetching the runs for ${foundLabware.barcode}.`];
                        }
                      }}
                      onRemove={async (labware) => {
                        await setValues((prev) => ({
                          ...prev,
                          labware: prev.labware.filter((lw) => lw.labware.barcode !== labware.barcode)
                        }));
                      }}
                    >
                      <LabwareScanPanel columns={[labwareColumns.barcode()]} />
                    </LabwareScanner>
                  </motion.div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </AppShell.Main>
    </AppShell>
  );
};

export default AteraRunQC;
