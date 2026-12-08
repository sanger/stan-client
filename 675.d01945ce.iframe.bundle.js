"use strict";(Array.isArray(globalThis.webpackChunkclient)?globalThis.webpackChunkclient:globalThis.webpackChunkclient=[]).push([[675],{"./src/lib/helpers.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{CI:()=>disabledBackgroundColorClassNames,EF:()=>backgroundColorClassNames,Kn:()=>LabwareDirection,Lb:()=>mapify,R3:()=>sampleTextColor,_f:()=>GridDirection,aJ:()=>SECTION_GROUPS_BG_COLORS,sn:()=>isSameArray,uv:()=>objectKeys,wz:()=>regexSort,x:()=>buildAddresses,yX:()=>Position});var _types_sdk__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./src/types/sdk.ts");__webpack_require__("./node_modules/lodash/lodash.js");function objectKeys(o){return Object.keys(o)}function*cycle(list){let i=0;const l=list.length;for(;;)yield list[i],i+=1,i===l&&(i=0)}let GridDirection=function(GridDirection){return GridDirection.RightDown="RightDown",GridDirection.DownRight="DownRight",GridDirection.RightUp="RightUp",GridDirection.UpRight="UpRight",GridDirection.LeftUp="LeftUp",GridDirection}({}),LabwareDirection=function(LabwareDirection){return LabwareDirection.Horizontal="Horizontal",LabwareDirection.Vertical="Vertical",LabwareDirection}({}),Position=function(Position){return Position.TopRight="TopRight",Position.BottomRight="BottomRight",Position.TopLeft="TopLeft",Position.BottomLeft="BottomLeft",Position.Right="Right",Position.Left="Left",Position}({});function createAddress(rowNumber,columnNumber){if(rowNumber>26)return`${rowNumber},${columnNumber}`;const aCharCode="A".charCodeAt(0);return`${String.fromCharCode(rowNumber+aCharCode-1)}${columnNumber}`}function buildAddresses(size,direction=GridDirection.RightDown){const{numRows,numColumns}=size,addresses=new Array;switch(direction){case GridDirection.RightDown:for(let row=1;row<=numRows;row++)for(let col=1;col<=numColumns;col++)addresses.push(createAddress(row,col));break;case GridDirection.DownRight:for(let col=1;col<=numColumns;col++)for(let row=1;row<=numRows;row++)addresses.push(createAddress(row,col));break;case GridDirection.RightUp:for(let row=numRows;row>=1;row--)for(let col=1;col<=numColumns;col++)addresses.push(createAddress(row,col));break;case GridDirection.LeftUp:for(let row=numRows;row>=1;row--)for(let col=numColumns;col>=1;col--)addresses.push(createAddress(row,col));break;default:throw new Error(`Unsupported direction: ${direction}`)}return addresses}const SAMPLE_COLORS=[{bgColor:"bg-sample-1-500",disabledBgColor:"bg-sample-1-200",textColor:"text-white"},{bgColor:"bg-sample-2-500",disabledBgColor:"bg-sample-2-200",textColor:"text-gray-900"},{bgColor:"bg-sample-3-500",disabledBgColor:"bg-sample-3-200",textColor:"text-white"},{bgColor:"bg-sample-4-500",disabledBgColor:"bg-sample-4-200",textColor:"text-gray-900"},{bgColor:"bg-sample-5-500",disabledBgColor:"bg-sample-5-200",textColor:"text-white"},{bgColor:"bg-sample-6-500",disabledBgColor:"bg-sample-6-200",textColor:"text-gray-900"},{bgColor:"bg-sample-7-500",disabledBgColor:"bg-sample-7-200",textColor:"text-gray-900"},{bgColor:"bg-sample-8-500",disabledBgColor:"bg-sample-8-200",textColor:"text-white"},{bgColor:"bg-sample-9-500",disabledBgColor:"bg-sample-9-200",textColor:"text-white"},{bgColor:"bg-sample-10-500",disabledBgColor:"bg-sample-10-200",textColor:"text-gray-900"},{bgColor:"bg-sample-11-500",disabledBgColor:"bg-sample-11-200",textColor:"text-white"},{bgColor:"bg-sample-12-500",disabledBgColor:"bg-sample-12-200",textColor:"text-white"},{bgColor:"bg-sample-13-500",disabledBgColor:"bg-sample-13-200",textColor:"text-white"},{bgColor:"bg-sample-14-500",disabledBgColor:"bg-sample-14-200",textColor:"text-gray-900"},{bgColor:"bg-sample-15-500",disabledBgColor:"bg-sample-15-200",textColor:"text-gray-900"},{bgColor:"bg-sample-16-500",disabledBgColor:"bg-sample-16-200",textColor:"text-gray-900"},{bgColor:"bg-sample-17-500",disabledBgColor:"bg-sample-17-200",textColor:"text-gray-900"},{bgColor:"bg-sample-18-500",disabledBgColor:"bg-sample-18-200",textColor:"text-gray-900"},{bgColor:"bg-sample-19-500",disabledBgColor:"bg-sample-19-200",textColor:"text-white"},{bgColor:"bg-sample-20-500",disabledBgColor:"bg-sample-20-200",textColor:"text-white"},{bgColor:"bg-sample-21-500",disabledBgColor:"bg-sample-21-200",textColor:"text-white"},{bgColor:"bg-sample-22-500",disabledBgColor:"bg-sample-22-200",textColor:"text-white"},{bgColor:"bg-sample-23-500",disabledBgColor:"bg-sample-23-200",textColor:"text-white"},{bgColor:"bg-sample-24-500",disabledBgColor:"bg-sample-24-200",textColor:"text-white"},{bgColor:"bg-sample-25-500",disabledBgColor:"bg-sample-25-200",textColor:"text-gray-900"},{bgColor:"bg-sample-26-500",disabledBgColor:"bg-sample-26-200",textColor:"text-white"},{bgColor:"bg-sample-27-500",disabledBgColor:"bg-sample-27-200",textColor:"text-gray-900"},{bgColor:"bg-sample-28-500",disabledBgColor:"bg-sample-28-200",textColor:"text-gray-900"},{bgColor:"bg-sample-29-500",disabledBgColor:"bg-sample-29-200",textColor:"text-white"},{bgColor:"bg-sample-30-500",disabledBgColor:"bg-sample-30-200",textColor:"text-gray-900"},{bgColor:"bg-sample-31-500",disabledBgColor:"bg-sample-31-200",textColor:"text-gray-900"},{bgColor:"bg-sample-32-500",disabledBgColor:"bg-sample-32-200",textColor:"text-gray-900"},{bgColor:"bg-sample-33-500",disabledBgColor:"bg-sample-33-200",textColor:"text-white"},{bgColor:"bg-sample-34-500",disabledBgColor:"bg-sample-34-200",textColor:"text-gray-900"},{bgColor:"bg-sample-35-500",disabledBgColor:"bg-sample-35-200",textColor:"text-white"},{bgColor:"bg-sample-36-500",disabledBgColor:"bg-sample-36-200",textColor:"text-white"},{bgColor:"bg-sample-37-500",disabledBgColor:"bg-sample-37-200",textColor:"text-gray-900"},{bgColor:"bg-sample-38-500",disabledBgColor:"bg-sample-38-200",textColor:"text-white"},{bgColor:"bg-sample-39-500",disabledBgColor:"bg-sample-39-200",textColor:"text-white"},{bgColor:"bg-sample-40-500",disabledBgColor:"bg-sample-40-200",textColor:"text-white"}];SAMPLE_COLORS.length;function sampleTextColor(bgColor){var _SAMPLE_COLORS$find;return null===(_SAMPLE_COLORS$find=SAMPLE_COLORS.find(color=>color.bgColor===bgColor))||void 0===_SAMPLE_COLORS$find?void 0:_SAMPLE_COLORS$find.textColor}function backgroundColorClassNames(){return cycle(SAMPLE_COLORS.map(color=>color.bgColor))}function disabledBackgroundColorClassNames(){return cycle(SAMPLE_COLORS.map(color=>color.disabledBgColor))}const SECTION_GROUPS_BG_COLORS=["bg-red-300","bg-orange-300","bg-amber-300","bg-yellow-300","bg-lime-300","bg-green-300","bg-emerald-300","bg-teal-300","bg-cyan-300","bg-sky-300","bg-blue-300","bg-indigo-300","bg-violet-300","bg-purple-300","bg-fuchsia-300","bg-pink-300","bg-rose-300","bg-slate-300"];function mapify(items,key){return new Map(items.map(item=>[item[key],item]))}function regexSort(a,b,regExp,alphaFirst=!0){let aPrim,aSec,bPrim,bSec,aAlpha=aPrim=a.replace(regExp.alpha,"");const bAlpha=bPrim=b.replace(regExp.alpha,""),aNumericVal=a.replace(regExp.numeric,""),bNumericVal=b.replace(regExp.numeric,""),aNumeric=aSec=""!==aNumericVal?parseInt(aNumericVal,10):Number.MAX_VALUE,bNumeric=bSec=""!==bNumericVal?parseInt(bNumericVal,10):Number.MAX_VALUE;return alphaFirst||(aPrim=aNumeric,bPrim=bNumeric,aSec=aAlpha,bSec=bAlpha),aPrim===bPrim?aSec===bSec?0:aSec>bSec?1:-1:aPrim>bPrim?1:-1}function isSameArray(array1,array2){return array1.length===array2.length&&array1.every(element=>array2.includes(element))}Object.values(_types_sdk__WEBPACK_IMPORTED_MODULE_0__.JqL).map(val=>({value:val,label:val}))},"./src/types/sdk.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{mDe:()=>ControlType,ZpU:()=>FlagPriority,IoU:()=>LabwareState,NN7:()=>LifeStage,W_V:()=>PassFail,JqL:()=>SlideCosting,xMG:()=>getSdk});var esm=__webpack_require__("./node_modules/graphql-request/build/esm/index.js");let ControlType=function(ControlType){return ControlType.Positive="positive",ControlType.Negative="negative",ControlType}({}),FlagPriority=function(FlagPriority){return FlagPriority.Note="note",FlagPriority.Flag="flag",FlagPriority}({}),LabwareState=function(LabwareState){return LabwareState.Empty="empty",LabwareState.Active="active",LabwareState.Discarded="discarded",LabwareState.Released="released",LabwareState.Destroyed="destroyed",LabwareState.Used="used",LabwareState.Frozen="frozen",LabwareState}({}),LifeStage=function(LifeStage){return LifeStage.Adult="adult",LifeStage.Paediatric="paediatric",LifeStage.Fetal="fetal",LifeStage}({}),PassFail=function(PassFail){return PassFail.Pass="pass",PassFail.Fail="fail",PassFail}({}),SlideCosting=function(SlideCosting){return SlideCosting.Faculty="Faculty",SlideCosting.Sgp="SGP",SlideCosting.WarrantyReplacement="Warranty_replacement",SlideCosting}({});esm.J1`
    fragment AddressPermDataFields on AddressPermData {
  address
  controlType
  seconds
  selected
}
    `;const AnalyserScanDataFieldsFragmentDoc=esm.J1`
    fragment AnalyserScanDataFields on AnalyserScanData {
  workNumberXeniumStudyIds {
    workNumber
    xeniumStudyId
  }
  probes
  cellSegmentationRecorded
}
    `,BioRiskFieldsFragmentDoc=esm.J1`
    fragment BioRiskFields on BioRisk {
  code
  enabled
}
    `,CellClassFieldsFragmentDoc=esm.J1`
    fragment CellClassFields on CellClass {
  name
  enabled
}
    `,CommentFieldsFragmentDoc=esm.J1`
    fragment CommentFields on Comment {
  id
  text
  category
  enabled
}
    `,DestructionReasonFieldsFragmentDoc=esm.J1`
    fragment DestructionReasonFields on DestructionReason {
  id
  text
  enabled
}
    `,EquipmentFieldsFragmentDoc=esm.J1`
    fragment EquipmentFields on Equipment {
  id
  name
  category
  enabled
}
    `,FileFieldsFragmentDoc=esm.J1`
    fragment FileFields on StanFile {
  created
  name
  url
  work {
    workNumber
  }
}
    `,FixativeFieldsFragmentDoc=esm.J1`
    fragment FixativeFields on Fixative {
  name
  enabled
}
    `,GraphSvgFieldsFragmentDoc=esm.J1`
    fragment GraphSVGFields on GraphSVG {
  svg
}
    `,LabwareTypeFieldsFragmentDoc=esm.J1`
    fragment LabwareTypeFields on LabwareType {
  name
  numRows
  numColumns
  labelType {
    name
  }
}
    `,TissueFieldsFragmentDoc=esm.J1`
    fragment TissueFields on Tissue {
  donor {
    donorName
    lifeStage
  }
  externalName
  spatialLocation {
    tissueType {
      name
    }
    code
    name
  }
  hmdmc {
    hmdmc
  }
  replicate
  medium {
    name
  }
  fixative {
    name
    enabled
  }
  collectionDate
}
    `,SampleFieldsFragmentDoc=esm.J1`
    fragment SampleFields on Sample {
  id
  section
  tissue {
    ...TissueFields
  }
  bioState {
    name
  }
  blockHighestSection
}
    `,SlotFieldsFragmentDoc=esm.J1`
    fragment SlotFields on Slot {
  id
  address
  labwareId
  samples {
    ...SampleFields
  }
}
    `,LabwareFieldsFragmentDoc=esm.J1`
    fragment LabwareFields on Labware {
  id
  barcode
  externalBarcode
  destroyed
  discarded
  released
  state
  frozen
  created
  numRows
  numColumns
  labwareType {
    ...LabwareTypeFields
  }
  slots {
    ...SlotFields
  }
}
    `,HistoryEntryFieldsFragmentDoc=esm.J1`
    fragment HistoryEntryFields on HistoryEntry {
  destinationLabwareId
  details
  eventId
  sampleId
  sourceLabwareId
  time
  username
  type
  workNumber
  address
  region
}
    `,FlagBarcodesFieldsFragmentDoc=esm.J1`
    fragment FlagBarcodesFields on FlagBarcodes {
  barcodes
  priority
}
    `,HistoryFieldsFragmentDoc=esm.J1`
    fragment HistoryFields on History {
  labware {
    ...LabwareFields
  }
  samples {
    ...SampleFields
  }
  entries {
    ...HistoryEntryFields
  }
  flagBarcodes {
    ...FlagBarcodesFields
  }
}
    `,HmdmcFieldsFragmentDoc=esm.J1`
    fragment HmdmcFields on Hmdmc {
  hmdmc
  enabled
}
    `,LabwareFlaggedFieldsFragmentDoc=esm.J1`
    fragment LabwareFlaggedFields on LabwareFlagged {
  id
  barcode
  externalBarcode
  destroyed
  discarded
  released
  flagged
  flagPriority
  state
  frozen
  created
  numRows
  numColumns
  labwareType {
    ...LabwareTypeFields
  }
  slots {
    ...SlotFields
  }
}
    `,RoiFieldsFragmentDoc=esm.J1`
    fragment RoiFields on Roi {
  sample {
    ...SampleFields
  }
  address
  roi
}
    `,LabwareRoiFieldsFragmentDoc=esm.J1`
    fragment LabwareRoiFields on LabwareRoi {
  barcode
  rois {
    ...RoiFields
  }
}
    `,LinkedLocationFieldsFragmentDoc=esm.J1`
    fragment LinkedLocationFields on LinkedLocation {
  barcode
  fixedName
  customName
  address
  numStored
  leaf
}
    `,LocationFieldsFragmentDoc=esm.J1`
    fragment LocationFields on Location {
  barcode
  fixedName
  customName
  address
  direction
  numStored
  leaf
  parent {
    barcode
    fixedName
    customName
  }
  size {
    numRows
    numColumns
  }
  stored {
    barcode
    address
  }
  children {
    ...LinkedLocationFields
  }
}
    `,NextReplicateDataFieldsFragmentDoc=esm.J1`
    fragment NextReplicateDataFields on NextReplicateData {
  barcodes
  donorId
  nextReplicateNumber
  spatialLocationId
}
    `,ActionFieldsFragmentDoc=esm.J1`
    fragment ActionFields on Action {
  source {
    ...SlotFields
  }
  destination {
    ...SlotFields
  }
  operationId
  sample {
    ...SampleFields
  }
}
    `,UserFieldsFragmentDoc=esm.J1`
    fragment UserFields on User {
  username
  role
}
    `,OperationFieldsFragmentDoc=esm.J1`
    fragment OperationFields on Operation {
  id
  operationType {
    name
  }
  actions {
    ...ActionFields
  }
  user {
    ...UserFields
  }
  performed
}
    `,PlanActionFieldsFragmentDoc=esm.J1`
    fragment PlanActionFields on PlanAction {
  newSection
  sampleThickness
  sectioningOrder
  sample {
    id
  }
  source {
    address
    labwareId
    samples {
      id
      tissue {
        ...TissueFields
      }
    }
  }
  destination {
    address
    labwareId
  }
}
    `,PrinterFieldsFragmentDoc=esm.J1`
    fragment PrinterFields on Printer {
  name
  labelTypes {
    name
  }
}
    `,ProbePanelFieldsFragmentDoc=esm.J1`
    fragment ProbePanelFields on ProbePanel {
  name
  enabled
  type
}
    `,ProteinPanelFieldsFragmentDoc=esm.J1`
    fragment ProteinPanelFields on ProteinPanel {
  name
  enabled
}
    `,ReagentSlotFieldsFragmentDoc=esm.J1`
    fragment ReagentSlotFields on ReagentSlot {
  address
  used
}
    `,RegisterResultFieldsFragmentDoc=(esm.J1`
    fragment ReagentPlateFields on ReagentPlate {
  barcode
  slots {
    ...ReagentSlotFields
  }
  numRows
  numColumns
  plateType
}
    `,esm.J1`
    fragment RegisterResultFields on RegisterResult {
  labware {
    ...LabwareFields
  }
  clashes {
    tissue {
      externalName
      donor {
        donorName
      }
      spatialLocation {
        code
        name
        tissueType {
          name
        }
      }
    }
    labware {
      barcode
      labwareType {
        name
      }
    }
  }
  labwareSolutions {
    barcode
    solutionName
  }
}
    `),ReleaseFileOptionFieldsFragmentDoc=esm.J1`
    fragment ReleaseFileOptionFields on ReleaseFileOption {
  displayName
  queryParamName
}
    `,SampleBioRiskFieldsFragmentDoc=esm.J1`
    fragment SampleBioRiskFields on SampleBioRisk {
  sampleId
  bioRiskCode
}
    `,SamplePositionFieldsFragmentDoc=esm.J1`
    fragment SamplePositionFields on SamplePosition {
  address
  region
  sampleId
  slotId
  operationId
}
    `,SlotCopyLoadFieldsFragmentDoc=esm.J1`
    fragment SlotCopyLoadFields on SlotCopyLoad {
  sources {
    barcode
    labwareState
  }
  operationType
  workNumber
  lpNumber
  executionType
  labwareType
  barcode
  bioState
  costing
  lotNumber
  probeLotNumber
  preBarcode
  cassetteLot
  contents {
    sourceBarcode
    sourceAddress
    destinationAddress
  }
}
    `,SlotPassFailFieldsFragmentDoc=esm.J1`
    fragment SlotPassFailFields on SlotPassFail {
  address
  result
  comment
}
    `,SlotRegionFieldsFragmentDoc=esm.J1`
    fragment SlotRegionFields on SlotRegion {
  enabled
  name
}
    `,SolutionFieldsFragmentDoc=esm.J1`
    fragment SolutionFields on Solution {
  name
  enabled
}
    `,SpeciesFieldsFragmentDoc=esm.J1`
    fragment SpeciesFields on Species {
  name
  enabled
}
    `,StainTypeFieldsFragmentDoc=esm.J1`
    fragment StainTypeFields on StainType {
  name
  measurementTypes
}
    `,SuggestedWorkFieldsFragmentDoc=esm.J1`
    fragment SuggestedWorkFields on SuggestedWork {
  barcode
  workNumber
}
    `,TissueTypeFieldsFragmentDoc=esm.J1`
    fragment TissueTypeFields on TissueType {
  name
  code
  spatialLocations {
    code
    name
  }
}
    `,ReleaseRecipientFieldsFragmentDoc=esm.J1`
    fragment ReleaseRecipientFields on ReleaseRecipient {
  username
  fullName
  enabled
}
    `,ProjectFieldsFragmentDoc=esm.J1`
    fragment ProjectFields on Project {
  name
  enabled
}
    `,ProgramFieldsFragmentDoc=esm.J1`
    fragment ProgramFields on Program {
  name
  enabled
}
    `,CostCodeFieldsFragmentDoc=esm.J1`
    fragment CostCodeFields on CostCode {
  code
  enabled
}
    `,WorkTypeFieldsFragmentDoc=esm.J1`
    fragment WorkTypeFields on WorkType {
  name
  enabled
}
    `,OmeroProjectFieldsFragmentDoc=esm.J1`
    fragment OmeroProjectFields on OmeroProject {
  name
  enabled
}
    `,DnapStudyFieldsFragmentDoc=esm.J1`
    fragment DnapStudyFields on DnapStudy {
  ssId
  name
  enabled
}
    `,ReleaseDestinationFieldsFragmentDoc=esm.J1`
    fragment ReleaseDestinationFields on ReleaseDestination {
  name
  enabled
}
    `,TreatmentTypeFieldsFragmentDoc=esm.J1`
    fragment TreatmentTypeFields on TreatmentType {
  name
  enabled
}
    `,WorkFieldsFragmentDoc=esm.J1`
    fragment WorkFields on Work {
  workNumber
  status
  workRequester {
    ...ReleaseRecipientFields
  }
  project {
    ...ProjectFields
  }
  program {
    ...ProgramFields
  }
  costCode {
    ...CostCodeFields
  }
  workTypes {
    ...WorkTypeFields
  }
  omeroProject {
    ...OmeroProjectFields
  }
  ateraStudy {
    ...DnapStudyFields
  }
  dnapStudy {
    ...DnapStudyFields
  }
  xeniumStudy {
    ...DnapStudyFields
  }
  facultyLead {
    ...ReleaseDestinationFields
  }
  numBlocks
  numSlides
  numOriginalSamples
  priority
  treatmentTypes {
    ...TreatmentTypeFields
  }
}
    `,WorkProgressTimeStampFieldFragmentDoc=esm.J1`
    fragment WorkProgressTimeStampField on WorkProgressTimestamp {
  type
  timestamp
}
    `,WorkProgressFieldsFragmentDoc=esm.J1`
    fragment WorkProgressFields on WorkProgress {
  work {
    ...WorkFields
  }
  timestamps {
    ...WorkProgressTimeStampField
  }
  mostRecentOperation
  workComment
}
    `,WorkSummaryGroupFieldsFragmentDoc=esm.J1`
    fragment WorkSummaryGroupFields on WorkSummaryGroup {
  workType {
    ...WorkTypeFields
  }
  numWorks
  status
  totalNumBlocks
  totalNumSlides
  totalNumOriginalSamples
}
    `,WorkWithCommentFieldsFragmentDoc=esm.J1`
    fragment WorkWithCommentFields on WorkWithComment {
  work {
    ...WorkFields
  }
  comment
}
    `,AddBioRiskDocument=esm.J1`
    mutation AddBioRisk($code: String!) {
  addBioRisk(code: $code) {
    ...BioRiskFields
  }
}
    ${BioRiskFieldsFragmentDoc}`,AddCommentDocument=esm.J1`
    mutation AddComment($category: String!, $text: String!) {
  addComment(category: $category, text: $text) {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,AddCostCodeDocument=esm.J1`
    mutation AddCostCode($code: String!) {
  addCostCode(code: $code) {
    ...CostCodeFields
  }
}
    ${CostCodeFieldsFragmentDoc}`,AddDestructionReasonDocument=esm.J1`
    mutation AddDestructionReason($text: String!) {
  addDestructionReason(text: $text) {
    ...DestructionReasonFields
  }
}
    ${DestructionReasonFieldsFragmentDoc}`,AddEquipmentDocument=esm.J1`
    mutation AddEquipment($category: String!, $name: String!) {
  addEquipment(category: $category, name: $name) {
    ...EquipmentFields
  }
}
    ${EquipmentFieldsFragmentDoc}`,AddExternalIdDocument=esm.J1`
    mutation AddExternalID($request: AddExternalIDRequest!) {
  addExternalID(request: $request) {
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    `,AddExternalIdsDocument=esm.J1`
    mutation AddExternalIds($request: AddExternalIdsRequest!) {
  addExternalIds(request: $request) {
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    `,AddFixativeDocument=esm.J1`
    mutation AddFixative($name: String!) {
  addFixative(name: $name) {
    ...FixativeFields
  }
}
    ${FixativeFieldsFragmentDoc}`,AddHmdmcDocument=esm.J1`
    mutation AddHmdmc($hmdmc: String!) {
  addHmdmc(hmdmc: $hmdmc) {
    ...HmdmcFields
  }
}
    ${HmdmcFieldsFragmentDoc}`,AddOmeroProjectDocument=esm.J1`
    mutation AddOmeroProject($name: String!) {
  addOmeroProject(name: $name) {
    ...OmeroProjectFields
  }
}
    ${OmeroProjectFieldsFragmentDoc}`,AddProbePanelDocument=esm.J1`
    mutation AddProbePanel($type: ProbeType!, $name: String!) {
  addProbePanel(type: $type, name: $name) {
    ...ProbePanelFields
  }
}
    ${ProbePanelFieldsFragmentDoc}`,AddProgramDocument=esm.J1`
    mutation AddProgram($name: String!) {
  addProgram(name: $name) {
    ...ProgramFields
  }
}
    ${ProgramFieldsFragmentDoc}`,AddProjectDocument=esm.J1`
    mutation AddProject($name: String!) {
  addProject(name: $name) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}`,AddProteinPanelDocument=esm.J1`
    mutation AddProteinPanel($name: String!) {
  addProteinPanel(name: $name) {
    ...ProteinPanelFields
  }
}
    ${ProteinPanelFieldsFragmentDoc}`,AddReleaseDestinationDocument=esm.J1`
    mutation AddReleaseDestination($name: String!) {
  addReleaseDestination(name: $name) {
    ...ReleaseDestinationFields
  }
}
    ${ReleaseDestinationFieldsFragmentDoc}`,AddReleaseRecipientDocument=esm.J1`
    mutation AddReleaseRecipient($username: String!, $fullName: String) {
  addReleaseRecipient(username: $username, fullName: $fullName) {
    ...ReleaseRecipientFields
  }
}
    ${ReleaseRecipientFieldsFragmentDoc}`,AddSlotRegionDocument=esm.J1`
    mutation AddSlotRegion($name: String!) {
  addSlotRegion(name: $name) {
    ...SlotRegionFields
  }
}
    ${SlotRegionFieldsFragmentDoc}`,AddSolutionDocument=esm.J1`
    mutation AddSolution($name: String!) {
  addSolution(name: $name) {
    ...SolutionFields
  }
}
    ${SolutionFieldsFragmentDoc}`,AddSpatialLocationsDocument=esm.J1`
    mutation AddSpatialLocations($request: AddSpatialLocationsRequest!) {
  addSpatialLocations(request: $request) {
    name
    spatialLocations {
      code
      name
    }
  }
}
    `,AddSpeciesDocument=esm.J1`
    mutation AddSpecies($name: String!) {
  addSpecies(name: $name) {
    ...SpeciesFields
  }
}
    ${SpeciesFieldsFragmentDoc}`,AddTissueTypeDocument=esm.J1`
    mutation AddTissueType($request: AddTissueTypeRequest!) {
  addTissueType(request: $request) {
    name
    code
    spatialLocations {
      code
      name
    }
  }
}
    `,AddTreatmentTypeDocument=esm.J1`
    mutation AddTreatmentType($name: String!) {
  addTreatmentType(name: $name) {
    ...TreatmentTypeFields
  }
}
    ${TreatmentTypeFieldsFragmentDoc}`,AddUserDocument=esm.J1`
    mutation AddUser($username: String!) {
  addUser(username: $username) {
    ...UserFields
  }
}
    ${UserFieldsFragmentDoc}`,AddWorkTypeDocument=esm.J1`
    mutation AddWorkType($name: String!) {
  addWorkType(name: $name) {
    ...WorkTypeFields
  }
}
    ${WorkTypeFieldsFragmentDoc}`,AliquotDocument=esm.J1`
    mutation Aliquot($request: AliquotRequest!) {
  aliquot(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      actions {
        sample {
          id
        }
        source {
          address
          labwareId
          samples {
            id
          }
        }
        destination {
          address
          labwareId
        }
      }
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,ConfirmDocument=esm.J1`
    mutation Confirm($request: ConfirmOperationRequest!) {
  confirmOperation(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,ConfirmSectionDocument=esm.J1`
    mutation ConfirmSection($request: ConfirmSectionRequest!) {
  confirmSection(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,CreateWorkDocument=esm.J1`
    mutation CreateWork($prefix: String!, $workTypes: [String!]!, $workRequester: String!, $project: String!, $program: String!, $costCode: String!, $numBlocks: Int, $numSlides: Int, $numOriginalSamples: Int, $omeroProject: String, $ssStudyId: Int, $xeniumStudyId: Int, $ateraStudyId: Int, $treatmentTypes: [String!], $facultyLead: String!) {
  createWork(
    prefix: $prefix
    workTypes: $workTypes
    workRequester: $workRequester
    project: $project
    program: $program
    costCode: $costCode
    numBlocks: $numBlocks
    numSlides: $numSlides
    numOriginalSamples: $numOriginalSamples
    omeroProject: $omeroProject
    ssStudyId: $ssStudyId
    xeniumStudyId: $xeniumStudyId
    ateraStudyId: $ateraStudyId
    treatmentTypes: $treatmentTypes
    facultyLead: $facultyLead
  ) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,DestroyDocument=esm.J1`
    mutation Destroy($request: DestroyRequest!) {
  destroy(request: $request) {
    destructions {
      labware {
        barcode
      }
    }
  }
}
    `,EmptyLocationDocument=esm.J1`
    mutation EmptyLocation($barcode: String!) {
  empty(locationBarcode: $barcode) {
    numUnstored
  }
}
    `,ExtractDocument=esm.J1`
    mutation Extract($request: ExtractRequest!) {
  extract(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      actions {
        sample {
          id
        }
        source {
          address
          labwareId
          samples {
            id
          }
        }
        destination {
          address
          labwareId
        }
      }
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,FlagLabwareDocument=esm.J1`
    mutation FlagLabware($request: FlagLabwareRequest!) {
  flagLabware(request: $request) {
    operations {
      id
    }
  }
}
    `,LoginDocument=esm.J1`
    mutation Login($username: String!, $password: String!) {
  login(username: $username, password: $password) {
    user {
      ...UserFields
    }
  }
}
    ${UserFieldsFragmentDoc}`,LogoutDocument=esm.J1`
    mutation Logout {
  logout
}
    `,PerformLibraryConstructionDocument=esm.J1`
    mutation PerformLibraryConstruction($requests: [LibraryConRequest!]!) {
  libraryCon(requests: $requests) {
    operations {
      id
    }
  }
}
    `,PerformParaffinProcessingDocument=esm.J1`
    mutation PerformParaffinProcessing($request: ParaffinProcessingRequest!) {
  performParaffinProcessing(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,PerformSolutionTransferDocument=esm.J1`
    mutation PerformSolutionTransfer($request: SolutionTransferRequest!) {
  performSolutionTransfer(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,PerformTissueBlockDocument=esm.J1`
    mutation PerformTissueBlock($request: TissueBlockRequest!) {
  performTissueBlock(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,PerformTissuePotDocument=esm.J1`
    mutation PerformTissuePot($request: PotProcessingRequest!) {
  performPotProcessing(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,PlanDocument=esm.J1`
    mutation Plan($request: PlanRequest!) {
  plan(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      planActions {
        ...PlanActionFields
      }
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${PlanActionFieldsFragmentDoc}`,PrintDocument=esm.J1`
    mutation Print($barcodes: [String!]!, $printer: String!) {
  printLabware(barcodes: $barcodes, printer: $printer)
}
    `,ReactivateLabwareDocument=esm.J1`
    mutation ReactivateLabware($items: [ReactivateLabware!]!) {
  reactivateLabware(items: $items) {
    labware {
      barcode
      state
    }
    operations {
      id
    }
  }
}
    `,RecordAnalyserDocument=esm.J1`
    mutation RecordAnalyser($request: AnalyserRequest!) {
  recordAnalyser(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordCompletionDocument=esm.J1`
    mutation RecordCompletion($request: CompletionRequest!) {
  recordCompletion(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordComplexStainDocument=esm.J1`
    mutation RecordComplexStain($request: ComplexStainRequest!) {
  recordComplexStain(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordExtractResultDocument=esm.J1`
    mutation RecordExtractResult($request: ExtractResultRequest!) {
  recordExtractResult(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordInPlaceDocument=esm.J1`
    mutation RecordInPlace($request: InPlaceOpRequest!) {
  recordInPlace(request: $request) {
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RecordLibraryPrepDocument=esm.J1`
    mutation RecordLibraryPrep($request: LibraryPrepRequest!) {
  libraryPrep(request: $request) {
    operations {
      id
    }
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RecordMetricsDocument=esm.J1`
    mutation RecordMetrics($request: SampleMetricsRequest!) {
  recordSampleMetrics(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordOpWithSlotCommentsDocument=esm.J1`
    mutation RecordOpWithSlotComments($request: OpWithSlotCommentsRequest!) {
  recordOpWithSlotComments(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordOpWithSlotMeasurementsDocument=esm.J1`
    mutation RecordOpWithSlotMeasurements($request: OpWithSlotMeasurementsRequest!) {
  recordOpWithSlotMeasurements(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordOrientationQcDocument=esm.J1`
    mutation RecordOrientationQC($request: OrientationRequest!) {
  recordOrientationQC(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordPermDocument=esm.J1`
    mutation RecordPerm($request: RecordPermRequest!) {
  recordPerm(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordProbeOperationDocument=esm.J1`
    mutation RecordProbeOperation($request: ProbeOperationRequest!) {
  recordProbeOperation(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordQcLabwareDocument=esm.J1`
    mutation RecordQCLabware($request: QCLabwareRequest!) {
  recordQCLabware(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordReagentTransferDocument=esm.J1`
    mutation RecordReagentTransfer($request: ReagentTransferRequest!) {
  reagentTransfer(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordRnaAnalysisDocument=esm.J1`
    mutation RecordRNAAnalysis($request: RNAAnalysisRequest!) {
  recordRNAAnalysis(request: $request) {
    operations {
      id
    }
  }
}
    `,RecordSampleProcessingCommentsDocument=esm.J1`
    mutation RecordSampleProcessingComments($request: SampleProcessingCommentRequest!) {
  recordSampleProcessingComments(request: $request) {
    labware {
      ...LabwareFields
    }
    operations {
      operationType {
        name
      }
      user {
        username
      }
      performed
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RecordStainResultDocument=esm.J1`
    mutation RecordStainResult($request: ResultRequest!) {
  recordStainResult(request: $request) {
    operations {
      id
    }
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RecordVisiumQcDocument=esm.J1`
    mutation RecordVisiumQC($request: ResultRequest!) {
  recordVisiumQC(request: $request) {
    operations {
      id
    }
  }
}
    `,RegisterAsEndUserDocument=esm.J1`
    mutation RegisterAsEndUser($username: String!, $password: String!) {
  registerAsEndUser(username: $username, password: $password) {
    user {
      ...UserFields
    }
  }
}
    ${UserFieldsFragmentDoc}`,RegisterOriginalSamplesDocument=esm.J1`
    mutation RegisterOriginalSamples($request: OriginalSampleRegisterRequest!) {
  registerOriginalSamples(request: $request) {
    ...RegisterResultFields
  }
}
    ${RegisterResultFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RegisterSectionsDocument=esm.J1`
    mutation RegisterSections($request: SectionRegisterRequest!) {
  registerSections(request: $request) {
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,RegisterTissuesDocument=esm.J1`
    mutation RegisterTissues($request: BlockRegisterRequest!) {
  registerBlocks(request: $request) {
    ...RegisterResultFields
  }
}
    ${RegisterResultFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,ReleaseLabwareDocument=esm.J1`
    mutation ReleaseLabware($releaseRequest: ReleaseRequest!) {
  release(request: $releaseRequest) {
    releases {
      id
      labware {
        barcode
      }
      destination {
        name
      }
      recipient {
        username
      }
    }
  }
}
    `,SaveSlotCopyDocument=esm.J1`
    mutation SaveSlotCopy($request: SlotCopySave!) {
  saveSlotCopy(request: $request) {
    ...SlotCopyLoadFields
  }
}
    ${SlotCopyLoadFieldsFragmentDoc}`,SegmentationDocument=esm.J1`
    mutation Segmentation($request: SegmentationRequest!) {
  segmentation(request: $request) {
    operations {
      id
    }
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,SetBioRiskEnabledDocument=esm.J1`
    mutation SetBioRiskEnabled($code: String!, $enabled: Boolean!) {
  setBioRiskEnabled(code: $code, enabled: $enabled) {
    ...BioRiskFields
  }
}
    ${BioRiskFieldsFragmentDoc}`,SetCellClassEnabledDocument=esm.J1`
    mutation SetCellClassEnabled($name: String!, $enabled: Boolean!) {
  setCellClassEnabled(name: $name, enabled: $enabled) {
    ...CellClassFields
  }
}
    ${CellClassFieldsFragmentDoc}`,SetCommentEnabledDocument=esm.J1`
    mutation SetCommentEnabled($commentId: Int!, $enabled: Boolean!) {
  setCommentEnabled(commentId: $commentId, enabled: $enabled) {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,SetCostCodeEnabledDocument=esm.J1`
    mutation SetCostCodeEnabled($code: String!, $enabled: Boolean!) {
  setCostCodeEnabled(code: $code, enabled: $enabled) {
    ...CostCodeFields
  }
}
    ${CostCodeFieldsFragmentDoc}`,SetDestructionReasonEnabledDocument=esm.J1`
    mutation SetDestructionReasonEnabled($text: String!, $enabled: Boolean!) {
  setDestructionReasonEnabled(text: $text, enabled: $enabled) {
    ...DestructionReasonFields
  }
}
    ${DestructionReasonFieldsFragmentDoc}`,SetEquipmentEnabledDocument=esm.J1`
    mutation SetEquipmentEnabled($equipmentId: Int!, $enabled: Boolean!) {
  setEquipmentEnabled(equipmentId: $equipmentId, enabled: $enabled) {
    ...EquipmentFields
  }
}
    ${EquipmentFieldsFragmentDoc}`,SetFixativeEnabledDocument=esm.J1`
    mutation SetFixativeEnabled($name: String!, $enabled: Boolean!) {
  setFixativeEnabled(name: $name, enabled: $enabled) {
    ...FixativeFields
  }
}
    ${FixativeFieldsFragmentDoc}`,SetHmdmcEnabledDocument=esm.J1`
    mutation SetHmdmcEnabled($hmdmc: String!, $enabled: Boolean!) {
  setHmdmcEnabled(hmdmc: $hmdmc, enabled: $enabled) {
    ...HmdmcFields
  }
}
    ${HmdmcFieldsFragmentDoc}`,SetLocationCustomNameDocument=esm.J1`
    mutation SetLocationCustomName($locationBarcode: String!, $newCustomName: String!) {
  setLocationCustomName(
    locationBarcode: $locationBarcode
    customName: $newCustomName
  ) {
    ...LocationFields
  }
}
    ${LocationFieldsFragmentDoc}
${LinkedLocationFieldsFragmentDoc}`,SetOmeroProjectEnabledDocument=esm.J1`
    mutation SetOmeroProjectEnabled($name: String!, $enabled: Boolean!) {
  setOmeroProjectEnabled(name: $name, enabled: $enabled) {
    ...OmeroProjectFields
  }
}
    ${OmeroProjectFieldsFragmentDoc}`,SetOpWorkRequestDocument=esm.J1`
    mutation SetOpWorkRequest($request: OpWorkRequest!) {
  setOperationWork(request: $request) {
    ...OperationFields
  }
}
    ${OperationFieldsFragmentDoc}
${ActionFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${UserFieldsFragmentDoc}`,SetProbePanelEnabledDocument=esm.J1`
    mutation SetProbePanelEnabled($type: ProbeType!, $name: String!, $enabled: Boolean!) {
  setProbePanelEnabled(type: $type, name: $name, enabled: $enabled) {
    ...ProbePanelFields
  }
}
    ${ProbePanelFieldsFragmentDoc}`,SetProgramEnabledDocument=esm.J1`
    mutation SetProgramEnabled($name: String!, $enabled: Boolean!) {
  setProgramEnabled(name: $name, enabled: $enabled) {
    ...ProgramFields
  }
}
    ${ProgramFieldsFragmentDoc}`,SetProjectEnabledDocument=esm.J1`
    mutation SetProjectEnabled($name: String!, $enabled: Boolean!) {
  setProjectEnabled(name: $name, enabled: $enabled) {
    ...ProjectFields
  }
}
    ${ProjectFieldsFragmentDoc}`,SetProteinPanelEnabledDocument=esm.J1`
    mutation SetProteinPanelEnabled($name: String!, $enabled: Boolean!) {
  setProteinPanelEnabled(name: $name, enabled: $enabled) {
    ...ProteinPanelFields
  }
}
    ${ProteinPanelFieldsFragmentDoc}`,SetReleaseDestinationEnabledDocument=esm.J1`
    mutation SetReleaseDestinationEnabled($name: String!, $enabled: Boolean!) {
  setReleaseDestinationEnabled(name: $name, enabled: $enabled) {
    ...ReleaseDestinationFields
  }
}
    ${ReleaseDestinationFieldsFragmentDoc}`,SetReleaseRecipientEnabledDocument=esm.J1`
    mutation SetReleaseRecipientEnabled($username: String!, $enabled: Boolean!) {
  setReleaseRecipientEnabled(username: $username, enabled: $enabled) {
    ...ReleaseRecipientFields
  }
}
    ${ReleaseRecipientFieldsFragmentDoc}`,SetSlotRegionEnabledDocument=esm.J1`
    mutation SetSlotRegionEnabled($name: String!, $enabled: Boolean!) {
  setSlotRegionEnabled(name: $name, enabled: $enabled) {
    ...SlotRegionFields
  }
}
    ${SlotRegionFieldsFragmentDoc}`,SetSolutionEnabledDocument=esm.J1`
    mutation SetSolutionEnabled($name: String!, $enabled: Boolean!) {
  setSolutionEnabled(name: $name, enabled: $enabled) {
    ...SolutionFields
  }
}
    ${SolutionFieldsFragmentDoc}`,SetSpeciesEnabledDocument=esm.J1`
    mutation SetSpeciesEnabled($name: String!, $enabled: Boolean!) {
  setSpeciesEnabled(name: $name, enabled: $enabled) {
    ...SpeciesFields
  }
}
    ${SpeciesFieldsFragmentDoc}`,SetTreatmentTypeEnabledDocument=esm.J1`
    mutation SetTreatmentTypeEnabled($name: String!, $enabled: Boolean!) {
  setTreatmentTypeEnabled(name: $name, enabled: $enabled) {
    ...TreatmentTypeFields
  }
}
    ${TreatmentTypeFieldsFragmentDoc}`,SetUserRoleDocument=esm.J1`
    mutation SetUserRole($username: String!, $role: UserRole!) {
  setUserRole(username: $username, role: $role) {
    ...UserFields
  }
}
    ${UserFieldsFragmentDoc}`,SetWorkTypeEnabledDocument=esm.J1`
    mutation SetWorkTypeEnabled($name: String!, $enabled: Boolean!) {
  setWorkTypeEnabled(name: $name, enabled: $enabled) {
    ...WorkTypeFields
  }
}
    ${WorkTypeFieldsFragmentDoc}`,SlotCopyDocument=esm.J1`
    mutation SlotCopy($request: SlotCopyRequest!) {
  slotCopy(request: $request) {
    labware {
      ...LabwareFields
    }
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,StainDocument=esm.J1`
    mutation Stain($request: StainRequest!) {
  stain(request: $request) {
    operations {
      id
    }
  }
}
    `,StoreDocument=esm.J1`
    mutation Store($store: [StoreInput!]!, $locationBarcode: String!) {
  store(store: $store, locationBarcode: $locationBarcode) {
    ...LocationFields
  }
}
    ${LocationFieldsFragmentDoc}
${LinkedLocationFieldsFragmentDoc}`,StoreBarcodeDocument=esm.J1`
    mutation StoreBarcode($barcode: String!, $locationBarcode: String!, $address: Address) {
  storeBarcode(
    barcode: $barcode
    locationBarcode: $locationBarcode
    address: $address
  ) {
    location {
      ...LocationFields
    }
  }
}
    ${LocationFieldsFragmentDoc}
${LinkedLocationFieldsFragmentDoc}`,TransferLocationItemsDocument=esm.J1`
    mutation TransferLocationItems($sourceBarcode: String!, $destinationBarcode: String!) {
  transfer(sourceBarcode: $sourceBarcode, destinationBarcode: $destinationBarcode) {
    ...LocationFields
  }
}
    ${LocationFieldsFragmentDoc}
${LinkedLocationFieldsFragmentDoc}`,UnreleaseDocument=esm.J1`
    mutation Unrelease($request: UnreleaseRequest!) {
  unrelease(request: $request) {
    operations {
      id
    }
  }
}
    `,UnstoreBarcodeDocument=esm.J1`
    mutation UnstoreBarcode($barcode: String!) {
  unstoreBarcode(barcode: $barcode) {
    barcode
    address
  }
}
    `,UpdateDnapStudiesDocument=esm.J1`
    mutation UpdateDnapStudies {
  updateDnapStudies {
    ssId
    name
    enabled
  }
}
    `,UpdateReleaseRecipientFullNameDocument=esm.J1`
    mutation UpdateReleaseRecipientFullName($username: String!, $fullName: String) {
  updateReleaseRecipientFullName(username: $username, fullName: $fullName) {
    ...ReleaseRecipientFields
  }
}
    ${ReleaseRecipientFieldsFragmentDoc}`,UpdateWorkAteraStudyDocument=esm.J1`
    mutation UpdateWorkAteraStudy($workNumber: String!, $ssStudyId: Int) {
  updateWorkAteraStudy(workNumber: $workNumber, ssStudyId: $ssStudyId) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkDnapStudyDocument=esm.J1`
    mutation UpdateWorkDnapStudy($workNumber: String!, $ssStudyId: Int) {
  updateWorkDnapStudy(workNumber: $workNumber, ssStudyId: $ssStudyId) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkNumBlocksDocument=esm.J1`
    mutation UpdateWorkNumBlocks($workNumber: String!, $numBlocks: Int) {
  updateWorkNumBlocks(workNumber: $workNumber, numBlocks: $numBlocks) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkNumOriginalSamplesDocument=esm.J1`
    mutation UpdateWorkNumOriginalSamples($workNumber: String!, $numOriginalSamples: Int) {
  updateWorkNumOriginalSamples(
    workNumber: $workNumber
    numOriginalSamples: $numOriginalSamples
  ) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkNumSlidesDocument=esm.J1`
    mutation UpdateWorkNumSlides($workNumber: String!, $numSlides: Int) {
  updateWorkNumSlides(workNumber: $workNumber, numSlides: $numSlides) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkOmeroProjectDocument=esm.J1`
    mutation UpdateWorkOmeroProject($workNumber: String!, $omeroProject: String) {
  updateWorkOmeroProject(workNumber: $workNumber, omeroProject: $omeroProject) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkPriorityDocument=esm.J1`
    mutation UpdateWorkPriority($workNumber: String!, $priority: String) {
  updateWorkPriority(workNumber: $workNumber, priority: $priority) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkStatusDocument=esm.J1`
    mutation UpdateWorkStatus($workNumber: String!, $status: WorkStatus!, $commentId: Int) {
  updateWorkStatus(
    workNumber: $workNumber
    status: $status
    commentId: $commentId
  ) {
    ...WorkWithCommentFields
  }
}
    ${WorkWithCommentFieldsFragmentDoc}
${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkTreatmentTypesDocument=esm.J1`
    mutation UpdateWorkTreatmentTypes($workNumber: String!, $treatmentTypes: [String!]!) {
  updateWorkTreatmentTypes(
    workNumber: $workNumber
    treatmentTypes: $treatmentTypes
  ) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkTypesDocument=esm.J1`
    mutation UpdateWorkTypes($workNumber: String!, $workTypes: [String!]!) {
  updateWorkWorkTypes(workNumber: $workNumber, workTypes: $workTypes) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,UpdateWorkXeniumStudyDocument=esm.J1`
    mutation UpdateWorkXeniumStudy($workNumber: String!, $ssStudyId: Int) {
  updateWorkXeniumStudy(workNumber: $workNumber, ssStudyId: $ssStudyId) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,VisiumAnalysisDocument=esm.J1`
    mutation VisiumAnalysis($request: VisiumAnalysisRequest!) {
  visiumAnalysis(request: $request) {
    operations {
      id
    }
  }
}
    `,AddCellClassDocument=esm.J1`
    mutation AddCellClass($name: String!) {
  addCellClass(name: $name) {
    ...CellClassFields
  }
}
    ${CellClassFieldsFragmentDoc}`,CleanOutDocument=esm.J1`
    mutation CleanOut($request: CleanOutRequest!) {
  cleanOut(request: $request) {
    operations {
      id
    }
  }
}
    `,CurrentUserDocument=esm.J1`
    query CurrentUser {
  user {
    ...UserFields
  }
}
    ${UserFieldsFragmentDoc}`,ExtractResultDocument=esm.J1`
    query ExtractResult($barcode: String!) {
  extractResult(barcode: $barcode) {
    result
    concentration
    labware {
      ...LabwareFlaggedFields
    }
  }
}
    ${LabwareFlaggedFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,FindDocument=esm.J1`
    query Find($request: FindRequest!) {
  find(request: $request) {
    numRecords
    entries {
      labwareId
      sampleId
      workNumbers
    }
    samples {
      id
      section
      tissue {
        replicate
        spatialLocation {
          tissueType {
            name
          }
        }
        externalName
        donor {
          donorName
        }
        medium {
          name
        }
        fixative {
          name
        }
      }
    }
    labware {
      id
      barcode
      externalBarcode
      created
      labwareType {
        name
      }
    }
    locations {
      id
      barcode
      customName
      fixedName
      direction
      size {
        numRows
        numColumns
      }
      qualifiedNameWithFirstBarcode
    }
    labwareLocations {
      labwareId
      locationId
      address
    }
  }
}
    `,FindFilesDocument=esm.J1`
    query FindFiles($workNumbers: [String!]!) {
  listFiles(workNumbers: $workNumbers) {
    ...FileFields
  }
}
    ${FileFieldsFragmentDoc}`,FindFlaggedLabwareDocument=esm.J1`
    query FindFlaggedLabware($barcode: String!) {
  labwareFlagged(barcode: $barcode) {
    ...LabwareFlaggedFields
  }
}
    ${LabwareFlaggedFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,FindHistoryDocument=esm.J1`
    query FindHistory($workNumber: String, $barcode: String, $donorName: [String!], $externalName: [String!], $eventType: String) {
  history(
    workNumber: $workNumber
    barcode: $barcode
    donorName: $donorName
    externalName: $externalName
    eventType: $eventType
  ) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryForDonorNameDocument=esm.J1`
    query FindHistoryForDonorName($donorName: String!) {
  historyForDonorName(donorName: $donorName) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryForExternalNameDocument=esm.J1`
    query FindHistoryForExternalName($externalName: String!) {
  historyForExternalName(externalName: $externalName) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryForLabwareBarcodeDocument=esm.J1`
    query FindHistoryForLabwareBarcode($barcode: String!) {
  historyForLabwareBarcode(barcode: $barcode) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryForSampleIdDocument=esm.J1`
    query FindHistoryForSampleId($sampleId: Int!) {
  historyForSampleId(sampleId: $sampleId) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryForWorkNumberDocument=esm.J1`
    query FindHistoryForWorkNumber($workNumber: String!) {
  historyForWorkNumber(workNumber: $workNumber) {
    ...HistoryFields
  }
}
    ${HistoryFieldsFragmentDoc}
${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${HistoryEntryFieldsFragmentDoc}
${FlagBarcodesFieldsFragmentDoc}`,FindHistoryGraphDocument=esm.J1`
    query FindHistoryGraph($workNumber: String, $barcode: String, $donorName: [String!], $externalName: [String!], $zoom: Float, $fontSize: Int) {
  historyGraph(
    workNumber: $workNumber
    barcode: $barcode
    donorName: $donorName
    externalName: $externalName
    zoom: $zoom
    fontSize: $fontSize
  ) {
    ...GraphSVGFields
  }
}
    ${GraphSvgFieldsFragmentDoc}`,FindIfOpExistsDocument=esm.J1`
    query FindIfOpExists($operationType: String!, $barcode: String!, $run: String, $workNumber: String) {
  opExists(
    operationType: $operationType
    barcode: $barcode
    run: $run
    workNumber: $workNumber
  )
}
    `,FindLabwareDocument=esm.J1`
    query FindLabware($barcode: String!) {
  labware(barcode: $barcode) {
    ...LabwareFields
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,FindLabwareLocationDocument=esm.J1`
    query FindLabwareLocation($barcodes: [String!]!) {
  stored(barcodes: $barcodes) {
    location {
      barcode
    }
  }
}
    `,FindLatestOperationDocument=esm.J1`
    query FindLatestOperation($barcode: String!, $operationType: String!) {
  findLatestOp(barcode: $barcode, operationType: $operationType) {
    id
  }
}
    `,FindLocationByBarcodeDocument=esm.J1`
    query FindLocationByBarcode($barcode: String!) {
  location(locationBarcode: $barcode) {
    ...LocationFields
  }
}
    ${LocationFieldsFragmentDoc}
${LinkedLocationFieldsFragmentDoc}`,FindMeasurementByBarcodeAndNameDocument=esm.J1`
    query FindMeasurementByBarcodeAndName($barcode: String!, $measurementName: String!) {
  measurementValueFromLabwareOrParent(barcode: $barcode, name: $measurementName) {
    address
    string
  }
}
    `,FindMeasurementValueFromLabwareOrAncestorDocument=esm.J1`
    query FindMeasurementValueFromLabwareOrAncestor($barcode: String!, $measurementName: String!) {
  measurementValueFromLabwareOrAncestor(barcode: $barcode, name: $measurementName) {
    address
    string
  }
}
    `,FindPassFailsDocument=esm.J1`
    query FindPassFails($barcode: String!, $operationType: String!) {
  passFails(barcode: $barcode, operationType: $operationType) {
    operation {
      ...OperationFields
    }
    slotPassFails {
      ...SlotPassFailFields
    }
  }
}
    ${OperationFieldsFragmentDoc}
${ActionFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${UserFieldsFragmentDoc}
${SlotPassFailFieldsFragmentDoc}`,FindPermDataDocument=esm.J1`
    query FindPermData($barcode: String!) {
  visiumPermData(barcode: $barcode) {
    labware {
      ...LabwareFlaggedFields
    }
    addressPermData {
      address
      controlType
      seconds
      selected
    }
    samplePositionResults {
      ...SamplePositionFields
    }
  }
}
    ${LabwareFlaggedFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${SamplePositionFieldsFragmentDoc}`,FindPlanDataDocument=esm.J1`
    query FindPlanData($barcode: String!) {
  planData(barcode: $barcode) {
    sources {
      ...LabwareFlaggedFields
    }
    destination {
      ...LabwareFlaggedFields
    }
    plan {
      operationType {
        name
      }
      planActions {
        ...PlanActionFields
      }
    }
    groups
  }
}
    ${LabwareFlaggedFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${PlanActionFieldsFragmentDoc}`,FindReagentPlateDocument=esm.J1`
    query FindReagentPlate($barcode: String!) {
  reagentPlate(barcode: $barcode) {
    numRows
    numColumns
    barcode
    slots {
      ...ReagentSlotFields
    }
    plateType
  }
}
    ${ReagentSlotFieldsFragmentDoc}`,FindSamplePositionsDocument=esm.J1`
    query FindSamplePositions($labwareBarcode: String!) {
  samplePositions(labwareBarcode: $labwareBarcode) {
    ...SamplePositionFields
  }
}
    ${SamplePositionFieldsFragmentDoc}`,FindStoragePathDocument=esm.J1`
    query FindStoragePath($locationBarcode: String!) {
  storagePath(locationBarcode: $locationBarcode) {
    ...LinkedLocationFields
  }
}
    ${LinkedLocationFieldsFragmentDoc}`,FindWorkInfoDocument=esm.J1`
    query FindWorkInfo($status: WorkStatus!) {
  works(status: [$status]) {
    workNumber
    workRequester {
      username
    }
    project {
      name
    }
  }
}
    `,FindWorkNumbersDocument=esm.J1`
    query FindWorkNumbers($status: WorkStatus!) {
  works(status: [$status]) {
    workNumber
  }
}
    `,FindWorkProgressDocument=esm.J1`
    query FindWorkProgress($workNumber: String, $workTypes: [String!], $programs: [String!], $statuses: [WorkStatus!], $requesters: [String!]) {
  workProgress(
    workNumber: $workNumber
    workTypes: $workTypes
    programs: $programs
    statuses: $statuses
    requesters: $requesters
  ) {
    ...WorkProgressFields
  }
}
    ${WorkProgressFieldsFragmentDoc}
${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}
${WorkProgressTimeStampFieldFragmentDoc}`,FindWorksCreatedByDocument=esm.J1`
    query FindWorksCreatedBy($username: String!) {
  worksCreatedBy(username: $username) {
    ...WorkFields
  }
}
    ${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,GetAllWorkInfoDocument=esm.J1`
    query GetAllWorkInfo {
  works {
    workNumber
    workRequester {
      username
    }
    project {
      name
    }
    status
  }
}
    `,GetAnalyserScanDataDocument=esm.J1`
    query GetAnalyserScanData($barcode: String!) {
  analyserScanData(barcode: $barcode) {
    ...AnalyserScanDataFields
  }
}
    ${AnalyserScanDataFieldsFragmentDoc}`,GetBioRisksDocument=esm.J1`
    query GetBioRisks($includeDisabled: Boolean) {
  bioRisks(includeDisabled: $includeDisabled) {
    ...BioRiskFields
  }
}
    ${BioRiskFieldsFragmentDoc}`,GetBlockProcessingInfoDocument=esm.J1`
    query GetBlockProcessingInfo {
  mediums {
    name
  }
  comments(includeDisabled: false, category: "Sample Processing") {
    ...CommentFields
  }
  labwareTypes {
    ...LabwareTypeFields
  }
}
    ${CommentFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}`,GetCellClassesDocument=esm.J1`
    query GetCellClasses($includeDisabled: Boolean) {
  cellClasses(includeDisabled: $includeDisabled) {
    ...CellClassFields
  }
}
    ${CellClassFieldsFragmentDoc}`,GetCleanedOutAddressesDocument=esm.J1`
    query GetCleanedOutAddresses($barcode: String!) {
  cleanedOutAddresses(barcode: $barcode)
}
    `,GetCommentsDocument=esm.J1`
    query GetComments($commentCategory: String, $includeDisabled: Boolean) {
  comments(category: $commentCategory, includeDisabled: $includeDisabled) {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetConfigurationDocument=esm.J1`
    query GetConfiguration {
  destructionReasons(includeDisabled: true) {
    ...DestructionReasonFields
  }
  comments(includeDisabled: true) {
    ...CommentFields
  }
  hmdmcs(includeDisabled: true) {
    ...HmdmcFields
  }
  species(includeDisabled: true) {
    ...SpeciesFields
  }
  fixatives(includeDisabled: true) {
    ...FixativeFields
  }
  releaseDestinations(includeDisabled: true) {
    ...ReleaseDestinationFields
  }
  releaseRecipients(includeDisabled: true) {
    ...ReleaseRecipientFields
  }
  projects(includeDisabled: true) {
    ...ProjectFields
  }
  costCodes(includeDisabled: true) {
    ...CostCodeFields
  }
  workTypes(includeDisabled: true) {
    ...WorkTypeFields
  }
  equipments(includeDisabled: true) {
    ...EquipmentFields
  }
  users(includeDisabled: true) {
    ...UserFields
  }
  solutions(includeDisabled: true) {
    ...SolutionFields
  }
  probePanels: probePanels(includeDisabled: true) {
    ...ProbePanelFields
  }
  programs(includeDisabled: true) {
    ...ProgramFields
  }
  omeroProjects(includeDisabled: true) {
    ...OmeroProjectFields
  }
  dnapStudies(includeDisabled: true) {
    ...DnapStudyFields
  }
  bioRisks(includeDisabled: true) {
    ...BioRiskFields
  }
  tissueTypes {
    ...TissueTypeFields
  }
  cellClasses(includeDisabled: true) {
    ...CellClassFields
  }
  proteinPanels(includeDisabled: true) {
    ...ProteinPanelFields
  }
  treatmentTypes(includeDisabled: true) {
    ...TreatmentTypeFields
  }
}
    ${DestructionReasonFieldsFragmentDoc}
${CommentFieldsFragmentDoc}
${HmdmcFieldsFragmentDoc}
${SpeciesFieldsFragmentDoc}
${FixativeFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ProjectFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${EquipmentFieldsFragmentDoc}
${UserFieldsFragmentDoc}
${SolutionFieldsFragmentDoc}
${ProbePanelFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${BioRiskFieldsFragmentDoc}
${TissueTypeFieldsFragmentDoc}
${CellClassFieldsFragmentDoc}
${ProteinPanelFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}`,GetDestroyInfoDocument=esm.J1`
    query GetDestroyInfo {
  destructionReasons {
    ...DestructionReasonFields
  }
}
    ${DestructionReasonFieldsFragmentDoc}`,GetDestructionReasonsDocument=esm.J1`
    query GetDestructionReasons($includeDisabled: Boolean) {
  destructionReasons(includeDisabled: $includeDisabled) {
    ...DestructionReasonFields
  }
}
    ${DestructionReasonFieldsFragmentDoc}`,GetDnapStudyDocument=esm.J1`
    query GetDnapStudy($ssId: Int!) {
  dnapStudy(ssId: $ssId) {
    ...DnapStudyFields
  }
}
    ${DnapStudyFieldsFragmentDoc}`,GetEquipmentsDocument=esm.J1`
    query GetEquipments($category: String, $includeDisabled: Boolean) {
  equipments(category: $category, includeDisabled: $includeDisabled) {
    ...EquipmentFields
  }
}
    ${EquipmentFieldsFragmentDoc}`,GetEventTypesDocument=esm.J1`
    query GetEventTypes {
  eventTypes
}
    `,GetParaffinProcessingInfoDocument=esm.J1`
    query GetParaffinProcessingInfo {
  comments(includeDisabled: false, category: "Paraffin processing program") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetLabwareBioRiskCodesDocument=esm.J1`
    query GetLabwareBioRiskCodes($barcode: String!) {
  labwareBioRiskCodes(barcode: $barcode) {
    ...SampleBioRiskFields
  }
}
    ${SampleBioRiskFieldsFragmentDoc}`,GetLabwareCostingDocument=esm.J1`
    query GetLabwareCosting($barcode: String!) {
  labwareCosting(barcode: $barcode)
}
    `,GetLabwareFlagDetailsDocument=esm.J1`
    query GetLabwareFlagDetails($barcodes: [String!]!) {
  labwareFlagDetails(barcodes: $barcodes) {
    barcode
    flags {
      barcode
      priority
      description
    }
  }
}
    `,GetLabwareInLocationDocument=esm.J1`
    query GetLabwareInLocation($locationBarcode: String!) {
  labwareInLocation(locationBarcode: $locationBarcode) {
    ...LabwareFields
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,GetLabwareOperationsDocument=esm.J1`
    query GetLabwareOperations($barcode: String!, $operationType: String!) {
  labwareOperations(barcode: $barcode, operationType: $operationType) {
    ...OperationFields
  }
}
    ${OperationFieldsFragmentDoc}
${ActionFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}
${UserFieldsFragmentDoc}`,GetNextReplicateNumberDocument=esm.J1`
    query GetNextReplicateNumber($barcodes: [String!]!) {
  nextReplicateNumbers(barcodes: $barcodes) {
    ...NextReplicateDataFields
  }
}
    ${NextReplicateDataFieldsFragmentDoc}`,GetOmeroProjectsDocument=esm.J1`
    query GetOmeroProjects {
  omeroProjects {
    name
    enabled
  }
}
    `,GetOperationTypesDocument=esm.J1`
    query GetOperationTypes {
  opTypes
}
    `,GetPotProcessingInfoDocument=esm.J1`
    query GetPotProcessingInfo {
  fixatives {
    name
  }
  comments(includeDisabled: false, category: "Sample Processing") {
    ...CommentFields
  }
  labwareTypes {
    ...LabwareTypeFields
  }
}
    ${CommentFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}`,GetPrintersDocument=esm.J1`
    query GetPrinters {
  printers {
    ...PrinterFields
  }
}
    ${PrinterFieldsFragmentDoc}`,GetProbeHybSlotsDocument=esm.J1`
    query GetProbeHybSlots($barcode: String!) {
  probeHybSlots(barcode: $barcode)
}
    `,GetProbePanelsDocument=esm.J1`
    query GetProbePanels($type: ProbeType!) {
  probePanels(type: $type) {
    name
    enabled
    type
  }
}
    `,GetProgramsDocument=esm.J1`
    query GetPrograms {
  programs {
    name
    enabled
  }
}
    `,GetProteinPanelsDocument=esm.J1`
    query GetProteinPanels($includeDisabled: Boolean) {
  proteinPanels(includeDisabled: $includeDisabled) {
    ...ProteinPanelFields
  }
}
    ${ProteinPanelFieldsFragmentDoc}`,GetRecordExtractResultInfoDocument=esm.J1`
    query GetRecordExtractResultInfo {
  comments(category: "extract result", includeDisabled: false) {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetRecordInPlaceInfoDocument=esm.J1`
    query GetRecordInPlaceInfo($category: String) {
  equipments(includeDisabled: false, category: $category) {
    ...EquipmentFields
  }
}
    ${EquipmentFieldsFragmentDoc}`,GetRegionsOfInterestDocument=esm.J1`
    query GetRegionsOfInterest($barcodes: [String!]!) {
  rois(barcodes: $barcodes) {
    ...LabwareRoiFields
  }
}
    ${LabwareRoiFieldsFragmentDoc}
${RoiFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,GetRegistrationInfoDocument=esm.J1`
    query GetRegistrationInfo {
  species {
    name
  }
  hmdmcs {
    hmdmc
  }
  labwareTypes {
    ...LabwareTypeFields
  }
  tissueTypes {
    name
    spatialLocations {
      name
      code
    }
  }
  fixatives {
    name
  }
  mediums {
    name
  }
  solutions {
    name
  }
  slotRegions {
    name
  }
  bioRisks {
    code
  }
  cellClasses {
    name
  }
}
    ${LabwareTypeFieldsFragmentDoc}`,GetReleaseColumnOptionsDocument=esm.J1`
    query GetReleaseColumnOptions($includeDisabled: Boolean) {
  releaseColumnOptions(includeDisabled: $includeDisabled) {
    ...ReleaseFileOptionFields
  }
}
    ${ReleaseFileOptionFieldsFragmentDoc}`,GetReleaseInfoDocument=esm.J1`
    query GetReleaseInfo {
  releaseDestinations {
    ...ReleaseDestinationFields
  }
  releaseRecipients {
    ...ReleaseRecipientFields
  }
  releaseColumnOptions {
    ...ReleaseFileOptionFields
  }
}
    ${ReleaseDestinationFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${ReleaseFileOptionFieldsFragmentDoc}`,GetRunNamesDocument=esm.J1`
    query GetRunNames($barcode: String!) {
  runNames(barcode: $barcode)
}
    `,GetRunRoisDocument=esm.J1`
    query GetRunRois($barcode: String!, $run: String!) {
  runRois(barcode: $barcode, run: $run) {
    ...RoiFields
  }
}
    ${RoiFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,GetSampleProcessingCommentsInfoDocument=esm.J1`
    query GetSampleProcessingCommentsInfo {
  comments: comments(includeDisabled: false, category: "Sample Processing") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetSearchInfoDocument=esm.J1`
    query GetSearchInfo {
  tissueTypes {
    name
  }
  labwareTypes {
    name
  }
  species {
    name
  }
}
    `,GetSectioningCommentsDocument=esm.J1`
    query GetSectioningComments {
  comments(category: "section") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetSectioningInfoDocument=esm.J1`
    query GetSectioningInfo {
  labwareTypes {
    ...LabwareTypeFields
  }
}
    ${LabwareTypeFieldsFragmentDoc}`,GetSlotRegionsDocument=esm.J1`
    query GetSlotRegions($includeDisabled: Boolean) {
  slotRegions(includeDisabled: $includeDisabled) {
    name
    enabled
  }
}
    `,GetSolutionTransferInfoDocument=esm.J1`
    query GetSolutionTransferInfo {
  solutions {
    name
  }
}
    `,GetStainInfoDocument=esm.J1`
    query GetStainInfo {
  stainTypes {
    ...StainTypeFields
  }
}
    ${StainTypeFieldsFragmentDoc}`,GetStainReagentTypesDocument=esm.J1`
    query GetStainReagentTypes {
  stainReagentTypes {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetStainingQcInfoDocument=esm.J1`
    query GetStainingQCInfo {
  comments(includeDisabled: false, category: "Imaging QC") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetSuggestedLabwareForWorkDocument=esm.J1`
    query GetSuggestedLabwareForWork($workNumber: String!, $forRelease: Boolean) {
  suggestedLabwareForWork(workNumber: $workNumber, forRelease: $forRelease) {
    ...LabwareFields
  }
}
    ${LabwareFieldsFragmentDoc}
${LabwareTypeFieldsFragmentDoc}
${SlotFieldsFragmentDoc}
${SampleFieldsFragmentDoc}
${TissueFieldsFragmentDoc}`,GetSuggestedWorkForLabwareDocument=esm.J1`
    query GetSuggestedWorkForLabware($barcodes: [String!]!, $includeInactive: Boolean) {
  suggestedWorkForLabware(barcodes: $barcodes, includeInactive: $includeInactive) {
    suggestedWorks {
      ...SuggestedWorkFields
    }
  }
}
    ${SuggestedWorkFieldsFragmentDoc}`,GetVisiumQcInfoDocument=esm.J1`
    query GetVisiumQCInfo {
  comments(includeDisabled: false, category: "Visium QC") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,GetWorkAllocationInfoDocument=esm.J1`
    query GetWorkAllocationInfo($commentCategory: String!, $workStatuses: [WorkStatus!]) {
  projects(includeDisabled: false) {
    ...ProjectFields
  }
  programs(includeDisabled: false) {
    ...ProgramFields
  }
  costCodes(includeDisabled: false) {
    ...CostCodeFields
  }
  worksWithComments(status: $workStatuses) {
    ...WorkWithCommentFields
  }
  workTypes {
    ...WorkTypeFields
  }
  comments(category: $commentCategory, includeDisabled: false) {
    ...CommentFields
  }
  releaseRecipients(includeDisabled: false) {
    ...ReleaseRecipientFields
  }
  omeroProjects(includeDisabled: false) {
    ...OmeroProjectFields
  }
  dnapStudies(includeDisabled: false) {
    ...DnapStudyFields
  }
  releaseDestinations(includeDisabled: false) {
    ...ReleaseDestinationFields
  }
  treatmentTypes(includeDisabled: false) {
    ...TreatmentTypeFields
  }
}
    ${ProjectFieldsFragmentDoc}
${ProgramFieldsFragmentDoc}
${CostCodeFieldsFragmentDoc}
${WorkWithCommentFieldsFragmentDoc}
${WorkFieldsFragmentDoc}
${ReleaseRecipientFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}
${OmeroProjectFieldsFragmentDoc}
${DnapStudyFieldsFragmentDoc}
${ReleaseDestinationFieldsFragmentDoc}
${TreatmentTypeFieldsFragmentDoc}
${CommentFieldsFragmentDoc}`,GetWorkNumbersDocument=esm.J1`
    query GetWorkNumbers {
  works {
    workNumber
  }
}
    `,GetWorkProgressInputsDocument=esm.J1`
    query GetWorkProgressInputs {
  workTypes(includeDisabled: true) {
    name
  }
  programs(includeDisabled: true) {
    name
  }
  releaseRecipients(includeDisabled: true) {
    username
  }
}
    `,GetWorkSummaryDocument=esm.J1`
    query GetWorkSummary {
  worksSummary {
    workSummaryGroups {
      ...WorkSummaryGroupFields
    }
    workTypes {
      name
    }
  }
}
    ${WorkSummaryGroupFieldsFragmentDoc}
${WorkTypeFieldsFragmentDoc}`,GetWorkTypesDocument=esm.J1`
    query GetWorkTypes {
  workTypes(includeDisabled: true) {
    name
  }
}
    `,GetXeniumQcInfoDocument=esm.J1`
    query GetXeniumQCInfo {
  comments(includeDisabled: false, category: "Xenium analyser QC") {
    ...CommentFields
  }
}
    ${CommentFieldsFragmentDoc}`,ReloadSlotCopyDocument=esm.J1`
    query ReloadSlotCopy($operationType: String!, $workNumber: String!, $lpNumber: String!) {
  reloadSlotCopy(
    operationType: $operationType
    workNumber: $workNumber
    lpNumber: $lpNumber
  ) {
    ...SlotCopyLoadFields
  }
}
    ${SlotCopyLoadFieldsFragmentDoc}`,defaultWrapper=(action,_operationName,_operationType,_variables)=>action();function getSdk(client,withWrapper=defaultWrapper){return{AddBioRisk:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddBioRiskDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddBioRisk","mutation",variables),AddComment:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddCommentDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddComment","mutation",variables),AddCostCode:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddCostCodeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddCostCode","mutation",variables),AddDestructionReason:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddDestructionReasonDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddDestructionReason","mutation",variables),AddEquipment:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddEquipmentDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddEquipment","mutation",variables),AddExternalID:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddExternalIdDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddExternalID","mutation",variables),AddExternalIds:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddExternalIdsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddExternalIds","mutation",variables),AddFixative:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddFixativeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddFixative","mutation",variables),AddHmdmc:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddHmdmcDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddHmdmc","mutation",variables),AddOmeroProject:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddOmeroProjectDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddOmeroProject","mutation",variables),AddProbePanel:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddProbePanelDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddProbePanel","mutation",variables),AddProgram:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddProgramDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddProgram","mutation",variables),AddProject:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddProjectDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddProject","mutation",variables),AddProteinPanel:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddProteinPanelDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddProteinPanel","mutation",variables),AddReleaseDestination:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddReleaseDestinationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddReleaseDestination","mutation",variables),AddReleaseRecipient:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddReleaseRecipientDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddReleaseRecipient","mutation",variables),AddSlotRegion:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddSlotRegionDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddSlotRegion","mutation",variables),AddSolution:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddSolutionDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddSolution","mutation",variables),AddSpatialLocations:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddSpatialLocationsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddSpatialLocations","mutation",variables),AddSpecies:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddSpeciesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddSpecies","mutation",variables),AddTissueType:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddTissueTypeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddTissueType","mutation",variables),AddTreatmentType:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddTreatmentTypeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddTreatmentType","mutation",variables),AddUser:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddUserDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddUser","mutation",variables),AddWorkType:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddWorkTypeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddWorkType","mutation",variables),Aliquot:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AliquotDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Aliquot","mutation",variables),Confirm:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ConfirmDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Confirm","mutation",variables),ConfirmSection:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ConfirmSectionDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"ConfirmSection","mutation",variables),CreateWork:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:CreateWorkDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"CreateWork","mutation",variables),Destroy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:DestroyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Destroy","mutation",variables),EmptyLocation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:EmptyLocationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"EmptyLocation","mutation",variables),Extract:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ExtractDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Extract","mutation",variables),FlagLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FlagLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FlagLabware","mutation",variables),Login:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:LoginDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Login","mutation",variables),Logout:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:LogoutDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Logout","mutation",variables),PerformLibraryConstruction:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PerformLibraryConstructionDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"PerformLibraryConstruction","mutation",variables),PerformParaffinProcessing:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PerformParaffinProcessingDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"PerformParaffinProcessing","mutation",variables),PerformSolutionTransfer:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PerformSolutionTransferDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"PerformSolutionTransfer","mutation",variables),PerformTissueBlock:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PerformTissueBlockDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"PerformTissueBlock","mutation",variables),PerformTissuePot:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PerformTissuePotDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"PerformTissuePot","mutation",variables),Plan:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PlanDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Plan","mutation",variables),Print:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:PrintDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Print","mutation",variables),ReactivateLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ReactivateLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"ReactivateLabware","mutation",variables),RecordAnalyser:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordAnalyserDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordAnalyser","mutation",variables),RecordCompletion:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordCompletionDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordCompletion","mutation",variables),RecordComplexStain:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordComplexStainDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordComplexStain","mutation",variables),RecordExtractResult:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordExtractResultDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordExtractResult","mutation",variables),RecordInPlace:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordInPlaceDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordInPlace","mutation",variables),RecordLibraryPrep:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordLibraryPrepDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordLibraryPrep","mutation",variables),RecordMetrics:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordMetricsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordMetrics","mutation",variables),RecordOpWithSlotComments:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordOpWithSlotCommentsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordOpWithSlotComments","mutation",variables),RecordOpWithSlotMeasurements:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordOpWithSlotMeasurementsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordOpWithSlotMeasurements","mutation",variables),RecordOrientationQC:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordOrientationQcDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordOrientationQC","mutation",variables),RecordPerm:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordPermDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordPerm","mutation",variables),RecordProbeOperation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordProbeOperationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordProbeOperation","mutation",variables),RecordQCLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordQcLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordQCLabware","mutation",variables),RecordReagentTransfer:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordReagentTransferDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordReagentTransfer","mutation",variables),RecordRNAAnalysis:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordRnaAnalysisDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordRNAAnalysis","mutation",variables),RecordSampleProcessingComments:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordSampleProcessingCommentsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordSampleProcessingComments","mutation",variables),RecordStainResult:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordStainResultDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordStainResult","mutation",variables),RecordVisiumQC:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RecordVisiumQcDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RecordVisiumQC","mutation",variables),RegisterAsEndUser:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RegisterAsEndUserDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RegisterAsEndUser","mutation",variables),RegisterOriginalSamples:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RegisterOriginalSamplesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RegisterOriginalSamples","mutation",variables),RegisterSections:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RegisterSectionsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RegisterSections","mutation",variables),RegisterTissues:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:RegisterTissuesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"RegisterTissues","mutation",variables),ReleaseLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ReleaseLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"ReleaseLabware","mutation",variables),SaveSlotCopy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SaveSlotCopyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SaveSlotCopy","mutation",variables),Segmentation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SegmentationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Segmentation","mutation",variables),SetBioRiskEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetBioRiskEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetBioRiskEnabled","mutation",variables),SetCellClassEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetCellClassEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetCellClassEnabled","mutation",variables),SetCommentEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetCommentEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetCommentEnabled","mutation",variables),SetCostCodeEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetCostCodeEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetCostCodeEnabled","mutation",variables),SetDestructionReasonEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetDestructionReasonEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetDestructionReasonEnabled","mutation",variables),SetEquipmentEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetEquipmentEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetEquipmentEnabled","mutation",variables),SetFixativeEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetFixativeEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetFixativeEnabled","mutation",variables),SetHmdmcEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetHmdmcEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetHmdmcEnabled","mutation",variables),SetLocationCustomName:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetLocationCustomNameDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetLocationCustomName","mutation",variables),SetOmeroProjectEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetOmeroProjectEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetOmeroProjectEnabled","mutation",variables),SetOpWorkRequest:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetOpWorkRequestDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetOpWorkRequest","mutation",variables),SetProbePanelEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetProbePanelEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetProbePanelEnabled","mutation",variables),SetProgramEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetProgramEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetProgramEnabled","mutation",variables),SetProjectEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetProjectEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetProjectEnabled","mutation",variables),SetProteinPanelEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetProteinPanelEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetProteinPanelEnabled","mutation",variables),SetReleaseDestinationEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetReleaseDestinationEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetReleaseDestinationEnabled","mutation",variables),SetReleaseRecipientEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetReleaseRecipientEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetReleaseRecipientEnabled","mutation",variables),SetSlotRegionEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetSlotRegionEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetSlotRegionEnabled","mutation",variables),SetSolutionEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetSolutionEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetSolutionEnabled","mutation",variables),SetSpeciesEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetSpeciesEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetSpeciesEnabled","mutation",variables),SetTreatmentTypeEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetTreatmentTypeEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetTreatmentTypeEnabled","mutation",variables),SetUserRole:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetUserRoleDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetUserRole","mutation",variables),SetWorkTypeEnabled:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SetWorkTypeEnabledDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SetWorkTypeEnabled","mutation",variables),SlotCopy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:SlotCopyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"SlotCopy","mutation",variables),Stain:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:StainDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Stain","mutation",variables),Store:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:StoreDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Store","mutation",variables),StoreBarcode:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:StoreBarcodeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"StoreBarcode","mutation",variables),TransferLocationItems:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:TransferLocationItemsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"TransferLocationItems","mutation",variables),Unrelease:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UnreleaseDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Unrelease","mutation",variables),UnstoreBarcode:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UnstoreBarcodeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UnstoreBarcode","mutation",variables),UpdateDnapStudies:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateDnapStudiesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateDnapStudies","mutation",variables),UpdateReleaseRecipientFullName:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateReleaseRecipientFullNameDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateReleaseRecipientFullName","mutation",variables),UpdateWorkAteraStudy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkAteraStudyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkAteraStudy","mutation",variables),UpdateWorkDnapStudy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkDnapStudyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkDnapStudy","mutation",variables),UpdateWorkNumBlocks:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkNumBlocksDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkNumBlocks","mutation",variables),UpdateWorkNumOriginalSamples:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkNumOriginalSamplesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkNumOriginalSamples","mutation",variables),UpdateWorkNumSlides:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkNumSlidesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkNumSlides","mutation",variables),UpdateWorkOmeroProject:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkOmeroProjectDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkOmeroProject","mutation",variables),UpdateWorkPriority:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkPriorityDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkPriority","mutation",variables),UpdateWorkStatus:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkStatusDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkStatus","mutation",variables),UpdateWorkTreatmentTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkTreatmentTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkTreatmentTypes","mutation",variables),UpdateWorkTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkTypes","mutation",variables),UpdateWorkXeniumStudy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:UpdateWorkXeniumStudyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"UpdateWorkXeniumStudy","mutation",variables),VisiumAnalysis:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:VisiumAnalysisDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"VisiumAnalysis","mutation",variables),AddCellClass:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:AddCellClassDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"AddCellClass","mutation",variables),CleanOut:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:CleanOutDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"CleanOut","mutation",variables),CurrentUser:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:CurrentUserDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"CurrentUser","query",variables),ExtractResult:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ExtractResultDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"ExtractResult","query",variables),Find:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"Find","query",variables),FindFiles:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindFilesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindFiles","query",variables),FindFlaggedLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindFlaggedLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindFlaggedLabware","query",variables),FindHistory:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistory","query",variables),FindHistoryForDonorName:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryForDonorNameDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryForDonorName","query",variables),FindHistoryForExternalName:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryForExternalNameDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryForExternalName","query",variables),FindHistoryForLabwareBarcode:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryForLabwareBarcodeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryForLabwareBarcode","query",variables),FindHistoryForSampleId:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryForSampleIdDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryForSampleId","query",variables),FindHistoryForWorkNumber:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryForWorkNumberDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryForWorkNumber","query",variables),FindHistoryGraph:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindHistoryGraphDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindHistoryGraph","query",variables),FindIfOpExists:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindIfOpExistsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindIfOpExists","query",variables),FindLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindLabware","query",variables),FindLabwareLocation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindLabwareLocationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindLabwareLocation","query",variables),FindLatestOperation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindLatestOperationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindLatestOperation","query",variables),FindLocationByBarcode:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindLocationByBarcodeDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindLocationByBarcode","query",variables),FindMeasurementByBarcodeAndName:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindMeasurementByBarcodeAndNameDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindMeasurementByBarcodeAndName","query",variables),FindMeasurementValueFromLabwareOrAncestor:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindMeasurementValueFromLabwareOrAncestorDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindMeasurementValueFromLabwareOrAncestor","query",variables),FindPassFails:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindPassFailsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindPassFails","query",variables),FindPermData:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindPermDataDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindPermData","query",variables),FindPlanData:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindPlanDataDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindPlanData","query",variables),FindReagentPlate:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindReagentPlateDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindReagentPlate","query",variables),FindSamplePositions:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindSamplePositionsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindSamplePositions","query",variables),FindStoragePath:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindStoragePathDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindStoragePath","query",variables),FindWorkInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindWorkInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindWorkInfo","query",variables),FindWorkNumbers:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindWorkNumbersDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindWorkNumbers","query",variables),FindWorkProgress:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindWorkProgressDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindWorkProgress","query",variables),FindWorksCreatedBy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:FindWorksCreatedByDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"FindWorksCreatedBy","query",variables),GetAllWorkInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetAllWorkInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetAllWorkInfo","query",variables),GetAnalyserScanData:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetAnalyserScanDataDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetAnalyserScanData","query",variables),GetBioRisks:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetBioRisksDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetBioRisks","query",variables),GetBlockProcessingInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetBlockProcessingInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetBlockProcessingInfo","query",variables),GetCellClasses:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetCellClassesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetCellClasses","query",variables),GetCleanedOutAddresses:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetCleanedOutAddressesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetCleanedOutAddresses","query",variables),GetComments:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetCommentsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetComments","query",variables),GetConfiguration:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetConfigurationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetConfiguration","query",variables),GetDestroyInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetDestroyInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetDestroyInfo","query",variables),GetDestructionReasons:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetDestructionReasonsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetDestructionReasons","query",variables),GetDnapStudy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetDnapStudyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetDnapStudy","query",variables),GetEquipments:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetEquipmentsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetEquipments","query",variables),GetEventTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetEventTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetEventTypes","query",variables),GetParaffinProcessingInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetParaffinProcessingInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetParaffinProcessingInfo","query",variables),GetLabwareBioRiskCodes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetLabwareBioRiskCodesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetLabwareBioRiskCodes","query",variables),GetLabwareCosting:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetLabwareCostingDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetLabwareCosting","query",variables),GetLabwareFlagDetails:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetLabwareFlagDetailsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetLabwareFlagDetails","query",variables),GetLabwareInLocation:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetLabwareInLocationDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetLabwareInLocation","query",variables),GetLabwareOperations:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetLabwareOperationsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetLabwareOperations","query",variables),GetNextReplicateNumber:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetNextReplicateNumberDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetNextReplicateNumber","query",variables),GetOmeroProjects:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetOmeroProjectsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetOmeroProjects","query",variables),GetOperationTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetOperationTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetOperationTypes","query",variables),GetPotProcessingInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetPotProcessingInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetPotProcessingInfo","query",variables),GetPrinters:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetPrintersDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetPrinters","query",variables),GetProbeHybSlots:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetProbeHybSlotsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetProbeHybSlots","query",variables),GetProbePanels:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetProbePanelsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetProbePanels","query",variables),GetPrograms:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetProgramsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetPrograms","query",variables),GetProteinPanels:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetProteinPanelsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetProteinPanels","query",variables),GetRecordExtractResultInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRecordExtractResultInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRecordExtractResultInfo","query",variables),GetRecordInPlaceInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRecordInPlaceInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRecordInPlaceInfo","query",variables),GetRegionsOfInterest:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRegionsOfInterestDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRegionsOfInterest","query",variables),GetRegistrationInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRegistrationInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRegistrationInfo","query",variables),GetReleaseColumnOptions:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetReleaseColumnOptionsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetReleaseColumnOptions","query",variables),GetReleaseInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetReleaseInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetReleaseInfo","query",variables),GetRunNames:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRunNamesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRunNames","query",variables),GetRunRois:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetRunRoisDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetRunRois","query",variables),GetSampleProcessingCommentsInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSampleProcessingCommentsInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSampleProcessingCommentsInfo","query",variables),GetSearchInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSearchInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSearchInfo","query",variables),GetSectioningComments:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSectioningCommentsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSectioningComments","query",variables),GetSectioningInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSectioningInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSectioningInfo","query",variables),GetSlotRegions:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSlotRegionsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSlotRegions","query",variables),GetSolutionTransferInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSolutionTransferInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSolutionTransferInfo","query",variables),GetStainInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetStainInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetStainInfo","query",variables),GetStainReagentTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetStainReagentTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetStainReagentTypes","query",variables),GetStainingQCInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetStainingQcInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetStainingQCInfo","query",variables),GetSuggestedLabwareForWork:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSuggestedLabwareForWorkDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSuggestedLabwareForWork","query",variables),GetSuggestedWorkForLabware:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetSuggestedWorkForLabwareDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetSuggestedWorkForLabware","query",variables),GetVisiumQCInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetVisiumQcInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetVisiumQCInfo","query",variables),GetWorkAllocationInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetWorkAllocationInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetWorkAllocationInfo","query",variables),GetWorkNumbers:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetWorkNumbersDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetWorkNumbers","query",variables),GetWorkProgressInputs:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetWorkProgressInputsDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetWorkProgressInputs","query",variables),GetWorkSummary:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetWorkSummaryDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetWorkSummary","query",variables),GetWorkTypes:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetWorkTypesDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetWorkTypes","query",variables),GetXeniumQCInfo:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:GetXeniumQcInfoDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"GetXeniumQCInfo","query",variables),ReloadSlotCopy:(variables,requestHeaders,signal)=>withWrapper(wrappedRequestHeaders=>client.request({document:ReloadSlotCopyDocument,variables,requestHeaders:{...requestHeaders,...wrappedRequestHeaders},signal}),"ReloadSlotCopy","query",variables)}}},"./src/types/stan.ts"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{PC:()=>alphaNumericSortDefault,UG:()=>extractServerErrors,y1:()=>LabwareTypeName});__webpack_require__("./src/types/sdk.ts");var _lib_helpers__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./src/lib/helpers.ts");let LabwareTypeName=function(LabwareTypeName){return LabwareTypeName.PROVIASETTE="Proviasette",LabwareTypeName.TUBE="Tube",LabwareTypeName.VISIUM_LP="Visium LP",LabwareTypeName.VISIUM_TO="Visium TO",LabwareTypeName.PLATE="96 well plate",LabwareTypeName.CASSETTE="Cassette",LabwareTypeName.VISIUM_ADH="Visium ADH",LabwareTypeName.FETAL_WASTE_CONTAINER="Fetal waste container",LabwareTypeName.DUAL_INDEX_PLATE="Dual index plate",LabwareTypeName.POT="Pot",LabwareTypeName.PRE_BARCODED_TUBE="Prebarcoded tube",LabwareTypeName.VISIUM_LP_CYTASSIST="CytAssist 6.5",LabwareTypeName.VISIUM_LP_CYTASSIST_XL="CytAssist 11",LabwareTypeName.VISIUM_LP_CYTASSIST_HD="CytAssist HD 6.5",LabwareTypeName.VISIUM_LP_CYTASSIST_HD_11="CytAssist HD 11",LabwareTypeName.VISIUM_LP_CYTASSIST_HD_3_6_5="CytAssist HD 3' 6.5",LabwareTypeName.VISIUM_LP_CYTASSIST_HD_3_11="CytAssist HD 3' 11",LabwareTypeName.XENIUM="Xenium",LabwareTypeName.STRIP_TUBE="8 strip tube",LabwareTypeName.SUPER_FROST_PLUS_SLIDE="SuperFrost Plus slide",LabwareTypeName.SCHOTT_SLIDE="Schott Nexterion Slide H",LabwareTypeName}({});function extractServerErrors(e){var _e$response$errors$ma,_e$response$errors,_reduce;return{message:null!==(_e$response$errors$ma=null===(_e$response$errors=e.response.errors)||void 0===_e$response$errors?void 0:_e$response$errors.map(error=>{var _error$message,_error$message$match;return(null==error||null===(_error$message=error.message)||void 0===_error$message||null===(_error$message$match=_error$message.match(/^.*\s:\s(.*)$/))||void 0===_error$message$match?void 0:_error$message$match[1])||(null==error?void 0:error.message)}).filter(Boolean).join("\n"))&&void 0!==_e$response$errors$ma?_e$response$errors$ma:null,problems:null!==(_reduce=e.response.errors.reduce((memo,graphQLError,_index,_original)=>{var _graphQLError$extensi;return null!==(_graphQLError$extensi=graphQLError.extensions)&&void 0!==_graphQLError$extensi&&_graphQLError$extensi.hasOwnProperty("problems")?[...memo,...graphQLError.extensions.problems]:memo},[]))&&void 0!==_reduce?_reduce:[]}}const alphaNumericSortDefault=(a,b,alphaFirst=!0)=>(0,_lib_helpers__WEBPACK_IMPORTED_MODULE_1__.wz)(a,b,{alpha:/[^a-zA-Z]*/g,numeric:/[^0-9]*/g},alphaFirst)}}]);
//# sourceMappingURL=675.d01945ce.iframe.bundle.js.map