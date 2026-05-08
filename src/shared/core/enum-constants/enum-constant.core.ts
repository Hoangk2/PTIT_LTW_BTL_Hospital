export enum EFormAction {
  CREATE = "CREATE",
  UPDATE = "UPDATE",
  VIEW = "VIEW",
}

export enum EFileIcon {
  excel = "assets/icons/icon-xlsx.svg",
  xls = "assets/icons/icon-xls.svg",
  xlsx = "assets/icons/icon-xlsx.svg",
  word = "assets/icons/icon-doc.svg",
  doc = "assets/icons/icon-doc.svg",
  docx = "assets/icons/icon-docx.svg",
  pdf = "assets/icons/icon-pdf.svg",
  csv = "assets/icons/icon-csv.svg",
  image = "assets/icons/icon-jpg.svg",
  jpg = "assets/icons/icon-jpg.svg",
  jpeg = "assets/icons/icon-jpeg.svg",
  png = "assets/icons/icon-png.svg",
  zip = "assets/icons/icon-zip.svg",
  rar = "assets/icons/icon-rar.svg",
  "7z" = "assets/icons/icon-7z.svg",
  avi = "assets/icons/icon-avi.svg",
  mp4 = "assets/icons/icon-mp4.svg",
  mov = "assets/icons/icon-mov.svg",
  mp3 = "assets/icons/icon-mp3.svg",
  wav = "assets/icons/icon-wav.svg",
  gif = "assets/icons/icon-gif.svg",
  bmp = "assets/icons/icon-bmp.svg",
  svg = "assets/icons/icon-svg.svg",
  pptx = "assets/icons/icon-ppt.svg",
  ppt = "assets/icons/icon-ppt.svg",
}

/* Định dạng của Date */
export enum EDateFormat {
  // dayjs format tokens
  YYYY = "YYYY",
  YYYY_MM_DD = "YYYY-MM-DD",
  DD_MM_YYYY = "DD/MM/YYYY",
  DD_MM_YYYY_DASH = "DD-MM-YYYY",
  MM_DD_YYYY = "MM/DD/YYYY",
  YYYY_MM_DD_SLASH = "YYYY/MM/DD",
  DD_MMM_YYYY = "DD MMM YYYY",
  DD_MMMM_YYYY = "DD MMMM YYYY",
  YYYY_MM_DD_HH_MM = "YYYY-MM-DD HH:mm",
  YYYY_MM_DD_HH_MM_SS = "YYYY-MM-DD HH:mm:ss",
  DD_MM_YYYY_HH_MM = "DD/MM/YYYY HH:mm",
  DD_MM_YYYY_HH_MM_SS = "DD/MM/YYYY HH:mm:ss",
  YYYY_MM_DD_T_HH_MM_SS_UTC = "YYYY-MM-DD[T]HH:mm:ss[Z]",
  YYYY_MM_DD_T_HH_MM_SS_SSS_UTC = "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]",
  MM_YYYY = "MM/YYYY",
  YYYY_MM = "YYYY-MM",
  MMM_YYYY = "MMM YYYY",
}

export const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20MB

/** Loại file gửi lên BE */
export enum EFileType {
  WORD = "WORD",
  PDF = "PDF",
  EXCEL = "EXCEL",
  IMAGE = "IMAGE",
  ZIP = "ZIP",
  OTHER = "OTHER",
}

export const POPUP_WRAPPER_DATA = "POPUP_WRAPPER_DATA";

export enum EEventName {
  CREATE = "CREATE",
  UPDATE = "UPDATE",
  VIEW = "VIEW",
  DELETE = "DELETE",
  ISSUE = "ISSUE",
  CANCEL = "CANCEL",
  SAVE = "SAVE",
}

export enum EVietnameseEvent {
  CREATE = "Thêm mới",
  UPDATE = "Chỉnh sửa",
  VIEW = "Xem",
  DELETE = "Xóa",
  ISSUE = "Ban hành",
}

export enum EEventIcon {
  UPDATE = "icon-edit-2",
  DELETE = "icon-delete",
  ISSUE = "icon-check-circle-filled",
}

export enum ETransformName {
  camelCase = "camelCase",
  kebabCase = "kebabCase",
  snakeCase = "snakeCase",
  startCase = "startCase",
  upperCase = "upperCase",
  lowerCase = "lowerCase",
  upperFirst = "upperFirst",
  lowerFirst = "lowerFirst",
  trim = "trim",
  trimStart = "trimStart",
  trimEnd = "trimEnd",
  toUpper = "toUpper",
  toLower = "toLower",
}
