import { PlannedSectionDetails } from '../../lib/machines/layout/layoutContext';
import { UploadProgress, UploadResult } from '../upload/useUpload';

export type Metric = {
  name: string;
  value: string;
};

export type SectionMetricData = {
  sectionGroups: Array<PlannedSectionDetails>;
  roi: string;
  metrics: Array<Metric>;
  file?: File;
  uploadInProgress?: UploadProgress;
  uploadResult?: UploadResult<any>;
};

/** The part of a metrics page's form that MetricsReader reads and updates */
export type MetricsForm = {
  sectionsMetricData: Array<SectionMetricData>;
};
