import { AssetClassification, AssetRequirementField } from '../types';

export interface TaxonomyDomainOption {
  id: 'all' | 'medical' | 'consumables' | 'general_hospital' | 'custom';
  label: string;
  shortLabel: string;
  iconName: string;
  description: string;
  badgeColor: string;
}

export const TAXONOMY_DOMAINS: TaxonomyDomainOption[] = [
  {
    id: 'all',
    label: 'همه ساختارها و شاخه‌ها',
    shortLabel: 'همه',
    iconName: 'FolderTree',
    description: 'نمایش یکپارچه کلیه ساختارهای پیش‌فرض مرجع فایل اکسل و ساختارهای سفارشی مرکز',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    id: 'medical',
    label: 'تجهیزات پزشکی و تشخیصی (رده اول تا سوم مرجع)',
    shortLabel: 'تجهیزات پزشکی',
    iconName: 'Stethoscope',
    description: 'دستگاه‌های تخصصی تشخیصی، درمانی، جراحی، تصویربرداری و آزمایشگاهی',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    id: 'consumables',
    label: 'ملزومات مصرفی و بهداشتی بیمارستان',
    shortLabel: 'اقلام مصرفی',
    iconName: 'Package',
    description: 'اقلام یکبارمصرف، تزریقی، پانسمان، جراحی و درناژ',
    badgeColor: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  {
    id: 'general_hospital',
    label: 'هتلینگ و پشتیبانی بستری بیمار',
    shortLabel: 'هتلینگ و جنرال',
    iconName: 'Building',
    description: 'تخت‌های بستری، ترانسپورت بیمار و تجهیزات پشتیبانی گازهای طبی',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    id: 'custom',
    label: 'ساختارهای سفارشی مرکز درمانی',
    shortLabel: 'ساختارهای سفارشی',
    iconName: 'Sparkles',
    description: 'ساختارهای ایجادشده و شخصی‌سازی‌شده توسط بیمارستان',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
  },
];

// Helper to generate standard medical device requirement fields for Type level
const makeDeviceFields = (
  specificFields: { name: string; type: AssetRequirementField['type']; required: boolean; helpText?: string; options?: string[] }[] = []
): AssetRequirementField[] => {
  const baseFields: AssetRequirementField[] = [
    { id: 'f-brand', name: 'برند و کمپانی سازنده', type: 'text', required: true, helpText: 'نام شرکت یا کمپانی سازنده دستگاه', order: 1 },
    { id: 'f-model', name: 'مدل فنی دستگاه', type: 'text', required: true, helpText: 'مدل دقیق درج‌شده روی پلاک مشخصات', order: 2 },
    { id: 'f-serial', name: 'شماره سریال شاسی', type: 'text', required: true, helpText: 'شماره سریال منحصر‌به‌فرد دستگاه', order: 3 },
    { id: 'f-asset-code', name: 'پلاک / کد اموال بیمارستان', type: 'text', required: true, helpText: 'کد الصاقی اموال بیمارستان', order: 4 },
    { id: 'f-country', name: 'کشور سازنده', type: 'text', required: false, helpText: 'کشور مبدا تولید دستگاه', order: 5 },
  ];

  let currentOrder = 6;
  const customList: AssetRequirementField[] = specificFields.map((sf, idx) => ({
    id: `f-spec-${idx + 1}`,
    name: sf.name,
    type: sf.type,
    required: sf.required,
    helpText: sf.helpText,
    options: sf.options,
    order: currentOrder++,
  }));

  const standardMaintenanceFields: AssetRequirementField[] = [
    { id: 'f-calib-period', name: 'دوره کالیبراسیون و آزمون ایمنی', type: 'select', required: true, options: ['شش‌ماهه', 'سالانه', 'دو سالانه', 'فاقد نیاز به کالیبراسیون'], helpText: 'بازه سررسید بازرسی دوره‌ای', order: currentOrder++ },
    { id: 'f-last-calib', name: 'تاریخ آخرین کالیبراسیون', type: 'date', required: false, helpText: 'تاریخ صدور آخرین گواهی کالیبراسیون معتبر', order: currentOrder++ },
  ];

  return [...baseFields, ...customList, ...standardMaintenanceFields];
};

// Helper to generate consumable requirement fields for Type level
const makeConsumableFields = (
  specificFields: { name: string; type: AssetRequirementField['type']; required: boolean; helpText?: string; options?: string[] }[] = []
): AssetRequirementField[] => {
  const base: AssetRequirementField[] = [
    { id: 'f-c-brand', name: 'برند / شرکت تولیدکننده', type: 'text', required: true, helpText: 'نام تجاری یا شرکت تولیدکننده', order: 1 },
    { id: 'f-c-batch', name: 'شماره لات / Batch Number', type: 'text', required: true, helpText: 'شماره سری ساخت کالا', order: 2 },
    { id: 'f-c-exp', name: 'تاریخ انقضا کالا', type: 'date', required: true, helpText: 'سررسید تاریخ انقضای محصول', order: 3 },
    { id: 'f-c-sterility', name: 'وضعیت استریلیزاسیون', type: 'select', required: true, options: ['استریل شده با گاز ETO', 'استریل شده با اشعه گاما', 'غیر استریل'], helpText: 'روش استریل بودن کالا', order: 4 },
  ];

  let curOrder = 5;
  const customs: AssetRequirementField[] = specificFields.map((sf, idx) => ({
    id: `f-c-spec-${idx + 1}`,
    name: sf.name,
    type: sf.type,
    required: sf.required,
    helpText: sf.helpText,
    options: sf.options,
    order: curOrder++,
  }));

  return [...base, ...customs];
};

export const INITIAL_STRUCTURES_DATA: AssetClassification[] = [
  // ==========================================================================
  // CATEGORY 1: تجهیزات تشخیصی و پایش بالینی (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-diag',
    name: 'تجهیزات تشخیصی و پایش بالینی',
    slug: 'diagnostic-monitoring-equipment',
    description: 'رده اول ساختار: کلیه سیستم‌ها و دستگاه‌های تشخیصی، مانیتورینگ علائم حیاتی و تجهیزات سنجش بالینی بیمارستان.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-01-DIAG',
    path: 'تجهیزات تشخیصی و پایش بالینی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 68,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 1.1: تجهیزات پایش و مانیتورینگ علائم حیاتی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-mon-vital',
    name: 'تجهیزات پایش و مانیتورینگ علائم حیاتی',
    slug: 'vital-signs-monitoring',
    description: 'رده دوم ساختار: مانیتورهای چندپارامتری بالینی، سیستم‌های نوار قلب، نوار مغز و پایش پارامترهای حیاتی.',
    parentId: 'cat-diag',
    parentName: 'تجهیزات تشخیصی و پایش بالینی',
    domain: 'medical',
    code: 'SUB-01-VITAL',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات پایش و مانیتورینگ علائم حیاتی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 38,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 1.1.1: مانیتور علائم حیاتی چندپارامتری (رده سوم اکسل)
  {
    id: 'type-mon-vital',
    name: 'مانیتور علائم حیاتی چندپارامتری',
    slug: 'multi-parameter-vital-signs-monitor',
    description: 'رده سوم ساختار: مانیتورهای بالینی نمایش ECG, NIBP, SpO2, Temp, Resp و IBP مناسب بخش‌های بستری و ویژه.',
    parentId: 'sub-mon-vital',
    parentName: 'تجهیزات پایش و مانیتورینگ علائم حیاتی',
    domain: 'medical',
    code: 'TYP-01-MON-01',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات پایش و مانیتورینگ علائم حیاتی > مانیتور علائم حیاتی چندپارامتری',
    isCustom: false,
    isLeaf: true,
    itemsCount: 18,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'سایز صفحه نمایش (اینچ)', type: 'select', required: true, options: ['10.4 اینچ', '12.1 اینچ', '15 اینچ', '17 اینچ و بالاتر'], helpText: 'اندازه نمایشگر مانیتور' },
      { name: 'ماژول‌های تخصصی نصب‌شده', type: 'select', required: true, options: ['استاندارد (ECG/SpO2/NIBP/Temp)', 'پیشرفته با IBP و EtCO2', 'کامل با BIS و گازتغذیه'], helpText: 'قابلیت‌های پایش تهاجمی' },
      { name: 'قابلیت اتصال به سانترال', type: 'boolean', required: true, helpText: 'پشتیبانی از شبکه بی‌سیم مانیتورینگ مرکزی' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'سایز صفحه نمایش (اینچ)', type: 'select', required: true, options: ['10.4 اینچ', '12.1 اینچ', '15 اینچ', '17 اینچ و بالاتر'], helpText: 'اندازه نمایشگر مانیتور' },
      { name: 'ماژول‌های تخصصی نصب‌شده', type: 'select', required: true, options: ['استاندارد (ECG/SpO2/NIBP/Temp)', 'پیشرفته با IBP و EtCO2', 'کامل با BIS و گازتغذیه'], helpText: 'قابلیت‌های پایش تهاجمی' },
      { name: 'قابلیت اتصال به سانترال', type: 'boolean', required: true, helpText: 'پشتیبانی از شبکه بی‌سیم مانیتورینگ مرکزی' },
    ]),
  },

  // TYPE 1.1.2: دستگاه الکتروکاردیوگراف (ECG)
  {
    id: 'type-mon-ecg',
    name: 'دستگاه الکتروکاردیوگراف (ECG / نوار قلب)',
    slug: 'electrocardiograph-ecg',
    description: 'رده سوم ساختار: دستگاه‌های ثبت سیگنال قلبی ۳، ۶ و ۱۲ کاناله.',
    parentId: 'sub-mon-vital',
    parentName: 'تجهیزات پایش و مانیتورینگ علائم حیاتی',
    domain: 'medical',
    code: 'TYP-01-MON-02',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات پایش و مانیتورینگ علائم حیاتی > دستگاه الکتروکاردیوگراف (ECG / نوار قلب)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 8,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'تعداد کانال‌های همزمان', type: 'select', required: true, options: ['3 کاناله', '6 کاناله', '12 کاناله تشخیصی'], helpText: 'تعداد کانال‌های رسم همزمان لیدهای قلبی' },
      { name: 'قابلیت تفسیر خودکار (Interpretation)', type: 'boolean', required: true, helpText: 'تحلیل خودکار آریتمی و بلوک‌های قلبی' },
      { name: 'نوع کاغذ پرینتر', type: 'select', required: false, options: ['رولی 80mm', 'رولی 110mm', 'زدفولد (Z-Fold) 210mm'], helpText: 'عرض و ساختار کاغذ چاپگر حرارتی' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'تعداد کانال‌های همزمان', type: 'select', required: true, options: ['3 کاناله', '6 کاناله', '12 کاناله تشخیصی'], helpText: 'تعداد کانال‌های رسم همزمان لیدهای قلبی' },
      { name: 'قابلیت تفسیر خودکار (Interpretation)', type: 'boolean', required: true, helpText: 'تحلیل خودکار آریتمی و بلوک‌های قلبی' },
      { name: 'نوع کاغذ پرینتر', type: 'select', required: false, options: ['رولی 80mm', 'رولی 110mm', 'زدفولد (Z-Fold) 210mm'], helpText: 'عرض و ساختار کاغذ چاپگر حرارتی' },
    ]),
  },

  // TYPE 1.1.3: دستگاه الکتروانسفالوگراف (EEG)
  {
    id: 'type-mon-eeg',
    name: 'دستگاه الکتروانسفالوگراف (EEG / نوار مغز)',
    slug: 'electroencephalograph-eeg',
    description: 'رده سوم ساختار: سیستم‌های ثبت سیگنال‌های الکتریکی مغز و ویدئو EEG.',
    parentId: 'sub-mon-vital',
    parentName: 'تجهیزات پایش و مانیتورینگ علائم حیاتی',
    domain: 'medical',
    code: 'TYP-01-MON-03',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات پایش و مانیتورینگ علائم حیاتی > دستگاه الکتروانسفالوگراف (EEG / نوار مغز)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 3,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'تعداد کانال‌های الکترود', type: 'select', required: true, options: ['16 کاناله', '32 کاناله', '64 کاناله تحقیقاتی'], helpText: 'تعداد ورودی الکترودهای سر' },
      { name: 'ماژول ویدئو همزمان (Video EEG)', type: 'boolean', required: true, helpText: 'همگام‌سازی ویدئوی بیمار با سیگنال مغزی' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'تعداد کانال‌های الکترود', type: 'select', required: true, options: ['16 کاناله', '32 کاناله', '64 کاناله تحقیقاتی'], helpText: 'تعداد ورودی الکترودهای سر' },
      { name: 'ماژول ویدئو همزمان (Video EEG)', type: 'boolean', required: true, helpText: 'همگام‌سازی ویدئوی بیمار با سیگنال مغزی' },
    ]),
  },

  // TYPE 1.1.4: پالس اکسی‌متر رومیزی و پرتابل
  {
    id: 'type-mon-pulse',
    name: 'پالس اکسی‌متر رومیزی و پرتابل',
    slug: 'pulse-oximeter',
    description: 'رده سوم ساختار: دستگاه‌های سنجش درصد اشباع اکسیژن خون و ضربان نبض.',
    parentId: 'sub-mon-vital',
    parentName: 'تجهیزات پایش و مانیتورینگ علائم حیاتی',
    domain: 'medical',
    code: 'TYP-01-MON-04',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات پایش و مانیتورینگ علائم حیاتی > پالس اکسی‌متر رومیزی و پرتابل',
    isCustom: false,
    isLeaf: true,
    itemsCount: 9,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'نوع کاربری دستگاه', type: 'select', required: true, options: ['رومیزی بیمارستانی با آلارم', 'پرتابل شارژی دستی', 'انگشتی درمانگاهی'], helpText: 'کلاس عملکردی پالس اکسی‌متر' },
      { name: 'نوع پروب سازگار', type: 'select', required: true, options: ['پروب بزرگسال', 'پروب اطفال و نوزاد (Wrap)', 'پروب Y شکل چندمنظوره'], helpText: 'اتصال پروب نوری' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'نوع کاربری دستگاه', type: 'select', required: true, options: ['رومیزی بیمارستانی با آلارم', 'پرتابل شارژی دستی', 'انگشتی درمانگاهی'], helpText: 'کلاس عملکردی پالس اکسی‌متر' },
      { name: 'نوع پروب سازگار', type: 'select', required: true, options: ['پروب بزرگسال', 'پروب اطفال و نوزاد (Wrap)', 'پروب Y شکل چندمنظوره'], helpText: 'اتصال پروب نوری' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 1.2: تجهیزات آندوسکوپی و تصویربرداری داخلی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-diag-endo',
    name: 'تجهیزات آندوسکوپی و تصویربرداری داخلی',
    slug: 'endoscopy-internal-imaging',
    description: 'رده دوم ساختار: سیستم‌های ویدئو آندوسکوپی گوارشی، برونکوسکوپی، آرتروسکوپی و سیستوسکوپی.',
    parentId: 'cat-diag',
    parentName: 'تجهیزات تشخیصی و پایش بالینی',
    domain: 'medical',
    code: 'SUB-01-ENDO',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات آندوسکوپی و تصویربرداری داخلی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 16,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 1.2.1: سیستم ویدئو گاستروسکوپ و کولونوسکوپ
  {
    id: 'type-endo-gastro',
    name: 'سیستم ویدئو گاستروسکوپ و کولونوسکوپ',
    slug: 'video-gastroscope-colonoscope',
    description: 'رده سوم ساختار: اسکوپ‌های انعطاف‌پذیر گوارش همراه پروسسور و منبع نور LED/زنون.',
    parentId: 'sub-diag-endo',
    parentName: 'تجهیزات آندوسکوپی و تصویربرداری داخلی',
    domain: 'medical',
    code: 'TYP-01-ENDO-01',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات آندوسکوپی و تصویربرداری داخلی > سیستم ویدئو گاستروسکوپ و کولونوسکوپ',
    isCustom: false,
    isLeaf: true,
    itemsCount: 7,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۲۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'رزولوشن پروسسور تصویر', type: 'select', required: true, options: ['Full HD (1080p)', '4K Ultra HD', 'استاندارد SD'], helpText: 'کیفیت خروجی سنسور تصویر' },
      { name: 'فناوری تصویربرداری بافت (NBI / FICE)', type: 'boolean', required: true, helpText: 'پشتیبانی از فناوری Narrow Band Imaging' },
      { name: 'قطر کانال کاری اسکوپ (میلی‌متر)', type: 'text', required: false, helpText: 'قطر داخلی لومن جهت بیوپسی و الکتروکوتری' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'رزولوشن پروسسور تصویر', type: 'select', required: true, options: ['Full HD (1080p)', '4K Ultra HD', 'استاندارد SD'], helpText: 'کیفیت خروجی سنسور تصویر' },
      { name: 'فناوری تصویربرداری بافت (NBI / FICE)', type: 'boolean', required: true, helpText: 'پشتیبانی از فناوری Narrow Band Imaging' },
      { name: 'قطر کانال کاری اسکوپ (میلی‌متر)', type: 'text', required: false, helpText: 'قطر داخلی لومن جهت بیوپسی و الکتروکوتری' },
    ]),
  },

  // TYPE 1.2.2: دستگاه برونکوسکوپ فیبروپتیک
  {
    id: 'type-endo-broncho',
    name: 'دستگاه برونکوسکوپ فیبروپتیک و ویدئویی',
    slug: 'bronchoscope-system',
    description: 'رده سوم ساختار: سیستم‌های مشاهده مجاری تنفسی و ریه مناسب بخش‌های ریه و ICU.',
    parentId: 'sub-diag-endo',
    parentName: 'تجهیزات آندوسکوپی و تصویربرداری داخلی',
    domain: 'medical',
    code: 'TYP-01-ENDO-02',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات آندوسکوپی و تصویربرداری داخلی > دستگاه برونکوسکوپ فیبروپتیک و ویدئویی',
    isCustom: false,
    isLeaf: true,
    itemsCount: 5,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۲۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'نوع سیستم تصویر', type: 'select', required: true, options: ['ویدئویی دیجیتال (Video-Bronchoscope)', 'فیبروپتیک چشمی (Fiber-Optic)'], helpText: 'تکنولوژی انتقال نور و تصویر' },
      { name: 'قطر خارجی لوله جاگذاری (mm)', type: 'text', required: true, helpText: 'قطر شفت اسکوپ (مثال: 4.9mm)' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'نوع سیستم تصویر', type: 'select', required: true, options: ['ویدئویی دیجیتال (Video-Bronchoscope)', 'فیبروپتیک چشمی (Fiber-Optic)'], helpText: 'تکنولوژی انتقال نور و تصویر' },
      { name: 'قطر خارجی لوله جاگذاری (mm)', type: 'text', required: true, helpText: 'قطر شفت اسکوپ (مثال: 4.9mm)' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 1.3: تجهیزات تخصصی بینایی‌سنجی و شنوایی‌سنجی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-diag-sensory',
    name: 'تجهیزات تخصصی بینایی‌سنجی و شنوایی‌سنجی',
    slug: 'ophthalmic-audiology-equipment',
    description: 'رده دوم ساختار: ادیومتر، تمپانومتر، اسلیت لامپ، اتورفرکتومتر و سیستم‌های سنجش حواس.',
    parentId: 'cat-diag',
    parentName: 'تجهیزات تشخیصی و پایش بالینی',
    domain: 'medical',
    code: 'SUB-01-SENS',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات تخصصی بینایی‌سنجی و شنوایی‌سنجی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 14,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 1.3.1: اسلیت لامپ و بیومیکروسکوپ چشم
  {
    id: 'type-sens-slit',
    name: 'اسلیت لامپ و بیومیکروسکوپ چشم (Slit Lamp)',
    slug: 'ophthalmic-slit-lamp',
    description: 'رده سوم ساختار: دستگاه معاینه ساختار قدامی و خلفی چشم با میکروسکوپ و نور شکافی.',
    parentId: 'sub-diag-sensory',
    parentName: 'تجهیزات تخصصی بینایی‌سنجی و شنوایی‌سنجی',
    domain: 'medical',
    code: 'TYP-01-SENS-01',
    path: 'تجهیزات تشخیصی و پایش بالینی > تجهیزات تخصصی بینایی‌سنجی و شنوایی‌سنجی > اسلیت لامپ و بیومیکروسکوپ چشم (Slit Lamp)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 6,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۲۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'مراحل بزرگنمایی میکروسکوپ', type: 'select', required: true, options: ['3 مرحله‌ای (10x/16x/25x)', '5 مرحله‌ای (6x/10x/16x/25x/40x)', 'زوم پیوسته'], helpText: 'بزرگنمایی اپتیکی دستگاه' },
      { name: 'ماژول تونومتر چشمی (Applanation Tonometer)', type: 'boolean', required: false, helpText: 'اندازه‌گیری فشار داخل چشم (IOP)' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'مراحل بزرگنمایی میکروسکوپ', type: 'select', required: true, options: ['3 مرحله‌ای (10x/16x/25x)', '5 مرحله‌ای (6x/10x/16x/25x/40x)', 'زوم پیوسته'], helpText: 'بزرگنمایی اپتیکی دستگاه' },
      { name: 'ماژول تونومتر چشمی (Applanation Tonometer)', type: 'boolean', required: false, helpText: 'اندازه‌گیری فشار داخل چشم (IOP)' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 2: تجهیزات درمانی، تنفسی و مراقبت‌های ویژه (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-therap',
    name: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    slug: 'therapeutic-critical-care-equipment',
    description: 'رده اول ساختار: سیستم‌های پشتیبانی حیات، ونتیلاتورهای مراقبت ویژه، بیهوشی، شوک، پمپ‌های تزریق و دیالیز.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-02-THERAP',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    isCustom: false,
    isLeaf: false,
    itemsCount: 94,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 2.1: تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-therap-resp',
    name: 'تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی',
    slug: 'respiratory-anesthesia-care',
    description: 'رده دوم ساختار: ونتیلاتورهای ICU و پرتابل، ماشین‌های بیهوشی، بای‌پپ/سی‌پپ و سیستم‌های گازهای طبی.',
    parentId: 'cat-therap',
    parentName: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    domain: 'medical',
    code: 'SUB-02-RESP',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 36,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 2.1.1: ونتیلاتور مراقبت‌های ویژه (ICU)
  {
    id: 'type-icu-vent',
    name: 'ونتیلاتور مراقبت‌های ویژه (ICU)',
    slug: 'icu-ventilator',
    description: 'رده سوم ساختار: دستگاه‌های پیشرفته تهویه مکانیکی تهاجمی و غیرتهاجمی بخش‌های ویژه.',
    parentId: 'sub-therap-resp',
    parentName: 'تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی',
    domain: 'medical',
    code: 'TYP-02-RESP-01',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی > ونتیلاتور مراقبت‌های ویژه (ICU)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 14,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'مدالیته‌های تنفسی دستگاه', type: 'select', required: true, options: ['تهاجمی و غیرتهاجمی کامل (VCV/PCV/SIMV/PSV/PRVC)', 'فقط تهاجمی', 'تهویه فرکانس بالا (HFOV)'], helpText: 'مدهای کاری پشتیبانی تنفس' },
      { name: 'بازه رده سنی بیمار', type: 'select', required: true, options: ['بزرگسال، اطفال و نوزاد (Adult/Ped/Neo)', 'بزرگسال و اطفال', 'فقط نوزادان'], helpText: 'پوشش وزن و حجم جاری ریه' },
      { name: 'تکنولوژی سنسور اکسیژن', type: 'select', required: false, options: ['پارامغناطیس دائمی (بدون مصرفی)', 'پیل شیمیایی گالوانیک O2', 'اولتراسونیک'], helpText: 'پایش درصد خلوص اکسیژن FiO2' },
      { name: 'حداکثر حجم جاری (Tidal Volume ml)', type: 'number', required: false, helpText: 'بیشینه حجم جاری قابل تحویل' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'مدالیته‌های تنفسی دستگاه', type: 'select', required: true, options: ['تهاجمی و غیرتهاجمی کامل (VCV/PCV/SIMV/PSV/PRVC)', 'فقط تهاجمی', 'تهویه فرکانس بالا (HFOV)'], helpText: 'مدهای کاری پشتیبانی تنفس' },
      { name: 'بازه رده سنی بیمار', type: 'select', required: true, options: ['بزرگسال، اطفال و نوزاد (Adult/Ped/Neo)', 'بزرگسال و اطفال', 'فقط نوزادان'], helpText: 'پوشش وزن و حجم جاری ریه' },
      { name: 'تکنولوژی سنسور اکسیژن', type: 'select', required: false, options: ['پارامغناطیس دائمی (بدون مصرفی)', 'پیل شیمیایی گالوانیک O2', 'اولتراسونیک'], helpText: 'پایش درصد خلوص اکسیژن FiO2' },
      { name: 'حداکثر حجم جاری (Tidal Volume ml)', type: 'number', required: false, helpText: 'بیشینه حجم جاری قابل تحویل' },
    ]),
  },

  // TYPE 2.1.2: ماشین بیهوشی و تبخیرکننده دارویی
  {
    id: 'type-anes-workstation',
    name: 'ماشین بیهوشی و تبخیرکننده دارویی (Anesthesia Machine)',
    slug: 'anesthesia-workstation',
    description: 'رده سوم ساختار: ایستگاه کاری بیهوشی اتاق عمل همراه ونتیلاتور بیهوشی و وپورایزر.',
    parentId: 'sub-therap-resp',
    parentName: 'تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی',
    domain: 'medical',
    code: 'TYP-02-RESP-02',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی > ماشین بیهوشی و تبخیرکننده دارویی (Anesthesia Machine)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 9,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'تعداد جایگاه وپورایزر (تبخیرکننده)', type: 'select', required: true, options: ['دو جایگاهه (Selectatec)', 'سه جایگاهه', 'تک جایگاهه'], helpText: 'اتصال وپورایزرهای ایزوفلوران و سووفلوران' },
      { name: 'ماژول آنالیز گازهای بیهوشی (Gas Module)', type: 'boolean', required: true, helpText: 'سنجش غلظت N2O, CO2, MAC و گازهای بیهوشی' },
      { name: 'سیستم تخلیه گازهای بیهوشی (AGSS)', type: 'boolean', required: true, helpText: 'اتصال به سیستم مکش گازهای زائد اتاق عمل' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'تعداد جایگاه وپورایزر (تبخیرکننده)', type: 'select', required: true, options: ['دو جایگاهه (Selectatec)', 'سه جایگاهه', 'تک جایگاهه'], helpText: 'اتصال وپورایزرهای ایزوفلوران و سووفلوران' },
      { name: 'ماژول آنالیز گازهای بیهوشی (Gas Module)', type: 'boolean', required: true, helpText: 'سنجش غلظت N2O, CO2, MAC و گازهای بیهوشی' },
      { name: 'سیستم تخلیه گازهای بیهوشی (AGSS)', type: 'boolean', required: true, helpText: 'اتصال به سیستم مکش گازهای زائد اتاق عمل' },
    ]),
  },

  // TYPE 2.1.3: دستگاه کمک‌تنفسی غیرتهاجمی (BiPAP / CPAP)
  {
    id: 'type-bipap-cpap',
    name: 'دستگاه کمک‌تنفسی غیرتهاجمی (BiPAP / CPAP)',
    slug: 'non-invasive-bipap-cpap',
    description: 'رده سوم ساختار: دستگاه‌های تنفس مصنوعی فشار مثبت دوسطحی و مداوم.',
    parentId: 'sub-therap-resp',
    parentName: 'تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی',
    domain: 'medical',
    code: 'TYP-02-RESP-03',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تنفسی، بیهوشی و اکسیژن‌تراپی > دستگاه کمک‌تنفسی غیرتهاجمی (BiPAP / CPAP)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 8,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'حداکثر فشار دمی IPAP (cmH2O)', type: 'number', required: true, helpText: 'بازه فشار مثبت تنفسی' },
      { name: 'مرطوب‌کننده حرارتی یکپارچه (Humidifier)', type: 'boolean', required: true, helpText: 'سیستم گرمکن و رطوبت‌ساز مسیر هوایی' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'حداکثر فشار دمی IPAP (cmH2O)', type: 'number', required: true, helpText: 'بازه فشار مثبت تنفسی' },
      { name: 'مرطوب‌کننده حرارتی یکپارچه (Humidifier)', type: 'boolean', required: true, helpText: 'سیستم گرمکن و رطوبت‌ساز مسیر هوایی' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 2.2: تجهیزات قلبی عروقی، احیا و شوک (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-therap-cardio',
    name: 'تجهیزات قلبی عروقی، احیا و شوک',
    slug: 'cardiovascular-resuscitation',
    description: 'رده دوم ساختار: الکتروشوک‌های بای‌فازیک، پیس‌میکرهای موقت، سیستم IABP و ماساژورهای اتوماتیک قلبی.',
    parentId: 'cat-therap',
    parentName: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    domain: 'medical',
    code: 'SUB-02-CARDIO',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات قلبی عروقی، احیا و شوک',
    isCustom: false,
    isLeaf: false,
    itemsCount: 18,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 2.2.1: دستگاه الکتروشوک و دفیبریلاتور بای‌فازیک
  {
    id: 'type-cardio-defib',
    name: 'دستگاه الکتروشوک و دفیبریلاتور بای‌فازیک (Defibrillator)',
    slug: 'biphasic-defibrillator',
    description: 'رده سوم ساختار: دستگاه‌های احیا قلبی، شوک سنکرون و غیرسنکرون و پیس‌میکر خارجی.',
    parentId: 'sub-therap-cardio',
    parentName: 'تجهیزات قلبی عروقی، احیا و شوک',
    domain: 'medical',
    code: 'TYP-02-CARDIO-01',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات قلبی عروقی، احیا و شوک > دستگاه الکتروشوک و دفیبریلاتور بای‌فازیک (Defibrillator)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 11,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'حداکثر سطح انرژی ژول (Joules)', type: 'select', required: true, options: ['200 ژول بای‌فازیک', '360 ژول بای‌فازیک'], helpText: 'توان تخلیه شوک الکتریکی' },
      { name: 'ماژول پیس‌میکر پوستی خارجی (Transcutaneous Pacing)', type: 'boolean', required: true, helpText: 'پشتیبانی از ضربان‌ساز پوستی اضطراری' },
      { name: 'حالت شوک اتوماتیک (AED Mode)', type: 'boolean', required: true, helpText: 'تحلیل خودکار ریتم قلبی و راهنمای صوتی احیا' },
      { name: 'وضعیت سلامت باتری پشتیبان', type: 'select', required: true, options: ['سالم (ظرفیت بالای ۹۰٪)', 'نیاز به تست تخلیه', 'نیازمند تعویض سلول'], helpText: 'پایش سلامت باتری داخلی دستگاه' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'حداکثر سطح انرژی ژول (Joules)', type: 'select', required: true, options: ['200 ژول بای‌فازیک', '360 ژول بای‌فازیک'], helpText: 'توان تخلیه شوک الکتریکی' },
      { name: 'ماژول پیس‌میکر پوستی خارجی (Transcutaneous Pacing)', type: 'boolean', required: true, helpText: 'پشتیبانی از ضربان‌ساز پوستی اضطراری' },
      { name: 'حالت شوک اتوماتیک (AED Mode)', type: 'boolean', required: true, helpText: 'تحلیل خودکار ریتم قلبی و راهنمای صوتی احیا' },
      { name: 'وضعیت سلامت باتری پشتیبان', type: 'select', required: true, options: ['سالم (ظرفیت بالای ۹۰٪)', 'نیاز به تست تخلیه', 'نیازمند تعویض سلول'], helpText: 'پایش سلامت باتری داخلی دستگاه' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 2.3: تجهیزات تزریق و انفوزیون دقیق (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-therap-infusion',
    name: 'تجهیزات تزریق و انفوزیون دقیق',
    slug: 'infusion-injection-systems',
    description: 'رده دوم ساختار: پمپ‌های سرنگ هوشمند، پمپ‌های سرم حجمی، پمپ‌های تغذیه و پمپ کنترل درد (PCA).',
    parentId: 'cat-therap',
    parentName: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    domain: 'medical',
    code: 'SUB-02-INF',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تزریق و انفوزیون دقیق',
    isCustom: false,
    isLeaf: false,
    itemsCount: 24,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 2.3.1: پمپ تزریق سرنگ هوشمند
  {
    id: 'type-inf-syr',
    name: 'پمپ تزریق سرنگ هوشمند (Syringe Pump)',
    slug: 'smart-syringe-pump',
    description: 'رده سوم ساختار: پمپ‌های تزریق میلی‌لیتری داروهای حساس قلبی، بیهوشی و بخش‌های ویژه.',
    parentId: 'sub-therap-infusion',
    parentName: 'تجهیزات تزریق و انفوزیون دقیق',
    domain: 'medical',
    code: 'TYP-02-INF-01',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات تزریق و انفوزیون دقیق > پمپ تزریق سرنگ هوشمند (Syringe Pump)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 16,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'سایز سرنگ‌های سازگار (ml)', type: 'select', required: true, options: ['تمامی سایزها (5, 10, 20, 50/60 ml)', 'فقط سرنگ‌های 20 تا 60 ml'], helpText: 'تشخیص خودکار کالیبراسیون سرنگ' },
      { name: 'کتابخانه دارویی هوشمند (Dose Error Reduction)', type: 'boolean', required: false, helpText: 'پروتکل دوزینگ ایمن داروها' },
      { name: 'دقت جریان تزریق (Flow Accuracy %)', type: 'text', required: false, helpText: 'دقت تزریق در مقیاس درصد خطا (مثال: ±2%)' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'سایز سرنگ‌های سازگار (ml)', type: 'select', required: true, options: ['تمامی سایزها (5, 10, 20, 50/60 ml)', 'فقط سرنگ‌های 20 تا 60 ml'], helpText: 'تشخیص خودکار کالیبراسیون سرنگ' },
      { name: 'کتابخانه دارویی هوشمند (Dose Error Reduction)', type: 'boolean', required: false, helpText: 'پروتکل دوزینگ ایمن داروها' },
      { name: 'دقت جریان تزریق (Flow Accuracy %)', type: 'text', required: false, helpText: 'دقت تزریق در مقیاس درصد خطا (مثال: ±2%)' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 2.4: تجهیزات نوزادان و مراقبت‌های ویژه اطفال (NICU)
  // --------------------------------------------------------------------------
  {
    id: 'sub-therap-nicu',
    name: 'تجهیزات نوزادان و مراقبت‌های ویژه اطفال (NICU)',
    slug: 'neonatal-pediatric-care',
    description: 'رده دوم ساختار: انکوباتورهای ثابت و پرتابل، وارمرهای تابشی، فتوتراپی LED و مانیتورینگ نوزاد.',
    parentId: 'cat-therap',
    parentName: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه',
    domain: 'medical',
    code: 'SUB-02-NICU',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات نوزادان و مراقبت‌های ویژه اطفال (NICU)',
    isCustom: false,
    isLeaf: false,
    itemsCount: 16,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 2.4.1: انکوباتور مراقبت‌های ویژه نوزاد
  {
    id: 'type-nicu-incub',
    name: 'انکوباتور مراقبت‌های ویژه نوزاد (Infant Incubator)',
    slug: 'infant-incubator',
    description: 'رده سوم ساختار: محفظه کنترل دما، رطوبت و اکسیژن نوزادان نارس.',
    parentId: 'sub-therap-nicu',
    parentName: 'تجهیزات نوزادان و مراقبت‌های ویژه اطفال (NICU)',
    domain: 'medical',
    code: 'TYP-02-NICU-01',
    path: 'تجهیزات درمانی، تنفسی و مراقبت‌های ویژه > تجهیزات نوزادان و مراقبت‌های ویژه اطفال (NICU) > انکوباتور مراقبت‌های ویژه نوزاد (Infant Incubator)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 8,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'سیستم سروو کنترل رطوبت و دما (Servo-Control)', type: 'boolean', required: true, helpText: 'تنظیم اتوماتیک دما بر پایه سنسور پوستی نوزاد' },
      { name: 'ترازوی دیجیتال داخلی نوزاد', type: 'boolean', required: false, helpText: 'توزین بدون خارج کردن نوزاد از محفظه' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'سیستم سروو کنترل رطوبت و دما (Servo-Control)', type: 'boolean', required: true, helpText: 'تنظیم اتوماتیک دما بر پایه سنسور پوستی نوزاد' },
      { name: 'ترازوی دیجیتال داخلی نوزاد', type: 'boolean', required: false, helpText: 'توزین بدون خارج کردن نوزاد از محفظه' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 3: تجهیزات جراحی و اتاق عمل (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-surg',
    name: 'تجهیزات جراحی و اتاق عمل',
    slug: 'surgical-operating-room-equipment',
    description: 'رده اول ساختار: سیستم‌های الکتروکوتر، چراغ‌های سیالتیک، تخت‌های جراحی، لاپاراسکوپی و میکروسکوپ‌های جراحی.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-03-SURG',
    path: 'تجهیزات جراحی و اتاق عمل',
    isCustom: false,
    isLeaf: false,
    itemsCount: 52,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 3.1: تجهیزات الکتروجراحی و برش حرارتی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-surg-electro',
    name: 'تجهیزات الکتروجراحی و برش حرارتی',
    slug: 'electrosurgery-thermal-devices',
    description: 'رده دوم ساختار: الکتروکوترهای مونوپولار و بای‌پولار، اسکالپل هارمونیک و آرگون پلاسما.',
    parentId: 'cat-surg',
    parentName: 'تجهیزات جراحی و اتاق عمل',
    domain: 'medical',
    code: 'SUB-03-ESU',
    path: 'تجهیزات جراحی و اتاق عمل > تجهیزات الکتروجراحی و برش حرارتی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 18,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 3.1.1: دستگاه الکتروکوتر جراحی (ESU)
  {
    id: 'type-surg-cautery',
    name: 'دستگاه الکتروکوتر جراحی (Electrosurgical Unit / ESU)',
    slug: 'electrosurgical-unit-esu',
    description: 'رده سوم ساختار: دستگاه‌های برش و انعقاد الکتریکی بافت در جراحی‌های عمومی و تخصصی.',
    parentId: 'sub-surg-electro',
    parentName: 'تجهیزات الکتروجراحی و برش حرارتی',
    domain: 'medical',
    code: 'TYP-03-ESU-01',
    path: 'تجهیزات جراحی و اتاق عمل > تجهیزات الکتروجراحی و برش حرارتی > دستگاه الکتروکوتر جراحی (Electrosurgical Unit / ESU)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 12,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'حداکثر توان خروجی برش مونوپولار (Watts)', type: 'select', required: true, options: ['300 وات', '350 وات', '400 وات'], helpText: 'توان برش خالص بافت' },
      { name: 'سیستم پایش تماس پلیت بیمار (CQM / REM)', type: 'boolean', required: true, helpText: 'جلوگیری از سوختگی پوست بیمار در محل پلیت' },
      { name: 'پشتیبانی از فناوری Vessel Sealing', type: 'boolean', required: false, helpText: 'سیل و انسداد لیگاشور عروق تا ۷ میلی‌متر' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'حداکثر توان خروجی برش مونوپولار (Watts)', type: 'select', required: true, options: ['300 وات', '350 وات', '400 وات'], helpText: 'توان برش خالص بافت' },
      { name: 'سیستم پایش تماس پلیت بیمار (CQM / REM)', type: 'boolean', required: true, helpText: 'جلوگیری از سوختگی پوست بیمار در محل پلیت' },
      { name: 'پشتیبانی از فناوری Vessel Sealing', type: 'boolean', required: false, helpText: 'سیل و انسداد لیگاشور عروق تا ۷ میلی‌متر' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 3.2: تجهیزات پشتیبانی محیطی اتاق عمل (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-surg-infra',
    name: 'تجهیزات پشتیبانی محیطی اتاق عمل',
    slug: 'or-infrastructure-support',
    description: 'رده دوم ساختار: چراغ‌های سیالتیک جراحی، تخت‌های جراحی الکتروهیدرولیک و ساکشن‌های پرتابل.',
    parentId: 'cat-surg',
    parentName: 'تجهیزات جراحی و اتاق عمل',
    domain: 'medical',
    code: 'SUB-03-INFRA',
    path: 'تجهیزات جراحی و اتاق عمل > تجهیزات پشتیبانی محیطی اتاق عمل',
    isCustom: false,
    isLeaf: false,
    itemsCount: 22,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 3.2.1: چراغ سیالتیک اتاق عمل
  {
    id: 'type-or-scialytic',
    name: 'چراغ سیالتیک جراحی (Surgical Light)',
    slug: 'surgical-scialytic-light',
    description: 'رده سوم ساختار: سیستم‌های روشنایی بدون سایه LED دو و سه‌قمره جراحی.',
    parentId: 'sub-surg-infra',
    parentName: 'تجهیزات پشتیبانی محیطی اتاق عمل',
    domain: 'medical',
    code: 'TYP-03-INFRA-01',
    path: 'تجهیزات جراحی و اتاق عمل > تجهیزات پشتیبانی محیطی اتاق عمل > چراغ سیالتیک جراحی (Surgical Light)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 10,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'شدت روشنایی لوکس (Lux)', type: 'select', required: true, options: ['120,000 لوکس', '140,000 لوکس', '160,000 لوکس'], helpText: 'شدت نور در مرکز میدان جراحی' },
      { name: 'تعداد قمرها و بازوها', type: 'select', required: true, options: ['دو قمره سقف', 'تک قمره پرتابل', 'سه قمره با بازوی مانیتور'], helpText: 'آرایش نصب چراغ' },
      { name: 'دوربین وایرلس داخل هندل (HD Camera)', type: 'boolean', required: false, helpText: 'ضبط و انتقال زنده تصویر فیلد عمل' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'شدت روشنایی لوکس (Lux)', type: 'select', required: true, options: ['120,000 لوکس', '140,000 لوکس', '160,000 لوکس'], helpText: 'شدت نور در مرکز میدان جراحی' },
      { name: 'تعداد قمرها و بازوها', type: 'select', required: true, options: ['دو قمره سقف', 'تک قمره پرتابل', 'سه قمره با بازوی مانیتور'], helpText: 'آرایش نصب چراغ' },
      { name: 'دوربین وایرلس داخل هندل (HD Camera)', type: 'boolean', required: false, helpText: 'ضبط و انتقال زنده تصویر فیلد عمل' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 4: تجهیزات تصویربرداری و پرتوپزشکی (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-imaging',
    name: 'تجهیزات تصویربرداری و پرتوپزشکی',
    slug: 'medical-imaging-radiology-equipment',
    description: 'رده اول ساختار: رادیولوژی دیجیتال، سی‌تی اسکن، ام‌آر‌آی، سونوگرافی داپلر، ماموگرافی و پزشکی هسته‌ای.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-04-IMG',
    path: 'تجهیزات تصویربرداری و پرتوپزشکی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 34,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 4.1: سیستم‌های تصویربرداری رادیوگرافی و فلوروسکوپی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-img-xray',
    name: 'سیستم‌های تصویربرداری رادیوگرافی و فلوروسکوپی',
    slug: 'radiography-fluoroscopy-systems',
    description: 'رده دوم ساختار: رادیولوژی دیجیتال ثابت DDR، رادیولوژی پرتابل، C-Arm اتاق عمل و ماموگرافی.',
    parentId: 'cat-imaging',
    parentName: 'تجهیزات تصویربرداری و پرتوپزشکی',
    domain: 'medical',
    code: 'SUB-04-XRAY',
    path: 'تجهیزات تصویربرداری و پرتوپزشکی > سیستم‌های تصویربرداری رادیوگرافی و فلوروسکوپی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 14,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 4.1.1: دستگاه رادیولوژی دیجیتال ثابت (DDR)
  {
    id: 'type-img-ddr',
    name: 'دستگاه رادیولوژی دیجیتال ثابت (Direct Digital Radiography)',
    slug: 'digital-radiography-ddr',
    description: 'رده سوم ساختار: سیستم تصویربرداری اشعه ایکس ثابت با دتکتور فلت پنل دیجیتال.',
    parentId: 'sub-img-xray',
    parentName: 'سیستم‌های تصویربرداری رادیوگرافی و فلوروسکوپی',
    domain: 'medical',
    code: 'TYP-04-XRAY-01',
    path: 'تجهیزات تصویربرداری و پرتوپزشکی > سیستم‌های تصویربرداری رادیوگرافی و فلوروسکوپی > دستگاه رادیولوژی دیجیتال ثابت (Direct Digital Radiography)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 4,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'توان ژنراتور اشعه ایکس (kW)', type: 'select', required: true, options: ['50 kW', '65 kW', '80 kW'], helpText: 'توان ژنراتور ولتاژ بالا فرکانس بالا' },
      { name: 'نوع دتکتور فلت پنل (FPD)', type: 'select', required: true, options: ['دتکتور بی‌سیم وایرلس (سزیم یدید CsI)', 'دتکتور کابلی ثابت'], helpText: 'تکنولوژی سنسور آشکارساز تصویر' },
      { name: 'تخت و استند بوکی موتوریزه', type: 'boolean', required: true, helpText: 'حرکات خودکار موقعیت‌یابی Auto-Tracking' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'توان ژنراتور اشعه ایکس (kW)', type: 'select', required: true, options: ['50 kW', '65 kW', '80 kW'], helpText: 'توان ژنراتور ولتاژ بالا فرکانس بالا' },
      { name: 'نوع دتکتور فلت پنل (FPD)', type: 'select', required: true, options: ['دتکتور بی‌سیم وایرلس (سزیم یدید CsI)', 'دتکتور کابلی ثابت'], helpText: 'تکنولوژی سنسور آشکارساز تصویر' },
      { name: 'تخت و استند بوکی موتوریزه', type: 'boolean', required: true, helpText: 'حرکات خودکار موقعیت‌یابی Auto-Tracking' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 4.2: سیستم‌های تصویربرداری اولتراسوند (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-img-ultrasound',
    name: 'سیستم‌های تصویربرداری اولتراسوند و اکوکاردیوگرافی',
    slug: 'ultrasound-echocardiography',
    description: 'رده دوم ساختار: سونوگرافی داپلر رنگی، سیستم‌های اکوکاردیوگرافی پیشرفته و سونوگرافی بالینی POCUS.',
    parentId: 'cat-imaging',
    parentName: 'تجهیزات تصویربرداری و پرتوپزشکی',
    domain: 'medical',
    code: 'SUB-04-US',
    path: 'تجهیزات تصویربرداری و پرتوپزشکی > سیستم‌های تصویربرداری اولتراسوند و اکوکاردیوگرافی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 12,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 4.2.1: دستگاه سونوگرافی داپلر رنگی
  {
    id: 'type-img-sono-color',
    name: 'دستگاه سونوگرافی داپلر رنگی (Color Doppler Ultrasound)',
    slug: 'color-doppler-ultrasound',
    description: 'رده سوم ساختار: سیستم تصویربرداری اولتراسونیک چندمنظوره با پروب‌های کانوکس، لینیر و واژینال.',
    parentId: 'sub-img-ultrasound',
    parentName: 'سیستم‌های تصویربرداری اولتراسوند و اکوکاردیوگرافی',
    domain: 'medical',
    code: 'TYP-04-US-01',
    path: 'تجهیزات تصویربرداری و پرتوپزشکی > سیستم‌های تصویربرداری اولتراسوند و اکوکاردیوگرافی > دستگاه سونوگرافی داپلر رنگی (Color Doppler Ultrasound)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 7,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'تعداد پورت‌های فعال پروب', type: 'select', required: true, options: ['3 پورت فعال', '4 پورت فعال', '5 پورت فعال'], helpText: 'اتصال همزمان ترانسدیوسرها' },
      { name: 'قابلیت تصویربرداری الاستوگرافی (Elastography)', type: 'boolean', required: false, helpText: 'سنجش سفتی و الاستیسیته بافت تومورال' },
      { name: 'پشتیبانی از پروب ۳D/4D حجمی', type: 'boolean', required: true, helpText: 'تصویربرداری سه‌بعدی و چهاربعدی زنان و زایمان' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'تعداد پورت‌های فعال پروب', type: 'select', required: true, options: ['3 پورت فعال', '4 پورت فعال', '5 پورت فعال'], helpText: 'اتصال همزمان ترانسدیوسرها' },
      { name: 'قابلیت تصویربرداری الاستوگرافی (Elastography)', type: 'boolean', required: false, helpText: 'سنجش سفتی و الاستیسیته بافت تومورال' },
      { name: 'پشتیبانی از پروب ۳D/4D حجمی', type: 'boolean', required: true, helpText: 'تصویربرداری سه‌بعدی و چهاربعدی زنان و زایمان' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 5: تجهیزات آزمایشگاهی و پاتولوژی (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-lab',
    name: 'تجهیزات آزمایشگاهی و پاتولوژی',
    slug: 'clinical-laboratory-pathology-equipment',
    description: 'رده اول ساختار: اتوآنالایزرهای بیوشیمی، هماتولوژی سل کانتر، الایزا، سانتریفیوژ و تجهیزات آماده‌سازی نمونه.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-05-LAB',
    path: 'تجهیزات آزمایشگاهی و پاتولوژی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 42,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 5.1: آنالایزرهای اتوماتیک آزمایشگاه بالینی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-lab-analyzers',
    name: 'آنالایزرهای اتوماتیک آزمایشگاه بالینی',
    slug: 'automated-clinical-analyzers',
    description: 'رده دوم ساختار: سیستم‌های اتوآنالایزر بیوشیمی، سل کانتر هماتولوژی و آنالایزرهای گاز خون.',
    parentId: 'cat-lab',
    parentName: 'تجهیزات آزمایشگاهی و پاتولوژی',
    domain: 'medical',
    code: 'SUB-05-AUTO',
    path: 'تجهیزات آزمایشگاهی و پاتولوژی > آنالایزرهای اتوماتیک آزمایشگاه بالینی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 22,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 5.1.1: اتوآنالایزر بیوشیمی بالینی
  {
    id: 'type-lab-biochem',
    name: 'دستگاه اتوآنالایزر بیوشیمی بالینی (Biochemistry Autoanalyzer)',
    slug: 'biochemistry-autoanalyzer',
    description: 'رده سوم ساختار: سیستم تمام اتوماتیک سنجش پارامترهای بیوشیمی خون و مایعات بدن.',
    parentId: 'sub-lab-analyzers',
    parentName: 'آنالایزرهای اتوماتیک آزمایشگاه بالینی',
    domain: 'medical',
    code: 'TYP-05-AUTO-01',
    path: 'تجهیزات آزمایشگاهی و پاتولوژی > آنالایزرهای اتوماتیک آزمایشگاه بالینی > دستگاه اتوآنالایزر بیوشیمی بالینی (Biochemistry Autoanalyzer)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 5,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'سرعت پردازش تست در ساعت (Throughput)', type: 'select', required: true, options: ['200 تست در ساعت', '400 تست در ساعت', '800 تست و بالاتر'], helpText: 'نرخ سنجش آزمون‌های فتومتری' },
      { name: 'سیستم سنجش الکترولیت‌ها (ISE Module)', type: 'boolean', required: true, helpText: 'ماژول سنجش سدیم، پتاسیم و کلر' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'سرعت پردازش تست در ساعت (Throughput)', type: 'select', required: true, options: ['200 تست در ساعت', '400 تست در ساعت', '800 تست و بالاتر'], helpText: 'نرخ سنجش آزمون‌های فتومتری' },
      { name: 'سیستم سنجش الکترولیت‌ها (ISE Module)', type: 'boolean', required: true, helpText: 'ماژول سنجش سدیم، پتاسیم و کلر' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 6: تجهیزات استریلیزاسیون و کنترل عفونت (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-steril',
    name: 'تجهیزات استریلیزاسیون و کنترل عفونت (CSSD)',
    slug: 'sterilization-infection-control',
    description: 'رده اول ساختار: اتوکلاوهای بخار بیمارستانی، اتوکلاو پلاسما، واشردیسینفکتور و سیستم‌های استریل مرکزی.',
    parentId: undefined,
    parentName: undefined,
    domain: 'medical',
    code: 'CAT-06-CSSD',
    path: 'تجهیزات استریلیزاسیون و کنترل عفونت (CSSD)',
    isCustom: false,
    isLeaf: false,
    itemsCount: 28,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 6.1: دستگاه‌های استریلیزاتور حرارتی و شیمیایی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-steril-auto',
    name: 'دستگاه‌های استریلیزاتور حرارتی و شیمیایی',
    slug: 'thermal-chemical-sterilizers',
    description: 'رده دوم ساختار: اتوکلاوهای بخار کلاس B، اتوکلاو پلاسما پراکسید هیدروژن و اتوکلاو سریع Flash.',
    parentId: 'cat-steril',
    parentName: 'تجهیزات استریلیزاسیون و کنترل عفونت (CSSD)',
    domain: 'medical',
    code: 'SUB-06-AUTO',
    path: 'تجهیزات استریلیزاسیون و کنترل عفونت (CSSD) > دستگاه‌های استریلیزاتور حرارتی و شیمیایی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 16,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 6.1.1: اتوکلاو بخار کلاس B بیمارستانی
  {
    id: 'type-steril-steam',
    name: 'اتوکلاو بخار کلاس B بیمارستانی (Steam Autoclave)',
    slug: 'hospital-steam-autoclave',
    description: 'رده سوم ساختار: استریلایزرهای بخار پیشرفته مجهز به پمپ وکیوم قوی مناسب CSSD و اتاق عمل.',
    parentId: 'sub-steril-auto',
    parentName: 'دستگاه‌های استریلیزاتور حرارتی و شیمیایی',
    domain: 'medical',
    code: 'TYP-06-AUTO-01',
    path: 'تجهیزات استریلیزاسیون و کنترل عفونت (CSSD) > دستگاه‌های استریلیزاتور حرارتی و شیمیایی > اتوکلاو بخار کلاس B بیمارستانی (Steam Autoclave)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 9,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'ظرفیت چمبر استریل (لیتر)', type: 'select', required: true, options: ['100 لیتر', '300 لیتر', '600 لیتر (دو درب Pass-Through)'], helpText: 'حجم مفید محفظه استریلیزاسیون' },
      { name: 'تعداد درب‌های محفظه', type: 'select', required: true, options: ['تک درب', 'دو درب Pass-Through (تفکیک کثیف/تمیز)'], helpText: 'سازگاری با استاندارد تفکیک زون CSSD' },
      { name: 'مولد بخار مستقل (Built-in Steam Generator)', type: 'boolean', required: true, helpText: 'تولید بخار بدون نیاز به دیگ بخار مرکزی' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'ظرفیت چمبر استریل (لیتر)', type: 'select', required: true, options: ['100 لیتر', '300 لیتر', '600 لیتر (دو درب Pass-Through)'], helpText: 'حجم مفید محفظه استریلیزاسیون' },
      { name: 'تعداد درب‌های محفظه', type: 'select', required: true, options: ['تک درب', 'دو درب Pass-Through (تفکیک کثیف/تمیز)'], helpText: 'سازگاری با استاندارد تفکیک زون CSSD' },
      { name: 'مولد بخار مستقل (Built-in Steam Generator)', type: 'boolean', required: true, helpText: 'تولید بخار بدون نیاز به دیگ بخار مرکزی' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 7: ملزومات مصرفی و بهداشتی درمانی (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-consumables',
    name: 'ملزومات مصرفی و بهداشتی درمانی',
    slug: 'medical-consumables-supplies',
    description: 'رده اول ساختار: کلیه اقلام یکبارمصرف بیمارستان شامل تزریقات، عروقی، پانسمان، جراحی و درناژ.',
    parentId: undefined,
    parentName: undefined,
    domain: 'consumables',
    code: 'CAT-07-CONS',
    path: 'ملزومات مصرفی و بهداشتی درمانی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 145,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 7.1: ملزومات تزریقی، عروقی و بیهوشی (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-cons-inject',
    name: 'ملزومات تزریقی، عروقی و بیهوشی',
    slug: 'injectable-vascular-supplies',
    description: 'رده دوم ساختار: سرنگ‌های لوئرلاک، آنژیوکت، ست‌های تزریق، لوله‌های تراشه و کاتترهای وریدی.',
    parentId: 'cat-consumables',
    parentName: 'ملزومات مصرفی و بهداشتی درمانی',
    domain: 'consumables',
    code: 'SUB-07-INJ',
    path: 'ملزومات مصرفی و بهداشتی درمانی > ملزومات تزریقی، عروقی و بیهوشی',
    isCustom: false,
    isLeaf: false,
    itemsCount: 82,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 7.1.1: سرنگ‌های استریل یکبارمصرف
  {
    id: 'type-cons-syringes',
    name: 'سرنگ‌های استریل یکبارمصرف (لوئرلاک و ساده)',
    slug: 'sterile-disposable-syringes',
    description: 'رده سوم ساختار: سرنگ‌های ۲، ۵، ۱۰، ۲۰ و ۵۰ سی‌سی با سرسوزن استریل.',
    parentId: 'sub-cons-inject',
    parentName: 'ملزومات تزریقی، عروقی و بیهوشی',
    domain: 'consumables',
    code: 'TYP-07-INJ-01',
    path: 'ملزومات مصرفی و بهداشتی درمانی > ملزومات تزریقی، عروقی و بیهوشی > سرنگ‌های استریل یکبارمصرف (لوئرلاک و ساده)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 45,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeConsumableFields([
      { name: 'حجم سرنگ (ml)', type: 'select', required: true, options: ['2 ml', '5 ml', '10 ml', '20 ml', '50/60 ml گاواژ'], helpText: 'ظرفیت حجمی سرنگ' },
      { name: 'نوع اتصال سرسوزن', type: 'select', required: true, options: ['پیچی لوئرلاک (Luer-Lock)', 'ساده لوئراسلیپ (Luer-Slip)'], helpText: 'قفل شدن ایمن سرسوزن' },
      { name: 'گیج سرسوزن (Gauge)', type: 'select', required: false, options: ['G19', 'G21', 'G23', 'G25', 'G27'], helpText: 'قطر سرسوزن متصل' },
    ]),
    defaultFieldsBackup: makeConsumableFields([
      { name: 'حجم سرنگ (ml)', type: 'select', required: true, options: ['2 ml', '5 ml', '10 ml', '20 ml', '50/60 ml گاواژ'], helpText: 'ظرفیت حجمی سرنگ' },
      { name: 'نوع اتصال سرسوزن', type: 'select', required: true, options: ['پیچی لوئرلاک (Luer-Lock)', 'ساده لوئراسلیپ (Luer-Slip)'], helpText: 'قفل شدن ایمن سرسوزن' },
      { name: 'گیج سرسوزن (Gauge)', type: 'select', required: false, options: ['G19', 'G21', 'G23', 'G25', 'G27'], helpText: 'قطر سرسوزن متصل' },
    ]),
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 7.2: ملزومات پانسمان، جراحی و کنترل عفونت (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-cons-wound',
    name: 'ملزومات پانسمان، جراحی و کنترل عفونت',
    slug: 'wound-care-surgical-supplies',
    description: 'رده دوم ساختار: دستکش‌های جراحی استریل، گاز، باندکشی، نخ‌های جراحی و تیغ بیستوری.',
    parentId: 'cat-consumables',
    parentName: 'ملزومات مصرفی و بهداشتی درمانی',
    domain: 'consumables',
    code: 'SUB-07-WOUND',
    path: 'ملزومات مصرفی و بهداشتی درمانی > ملزومات پانسمان، جراحی و کنترل عفونت',
    isCustom: false,
    isLeaf: false,
    itemsCount: 63,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 7.2.1: دستکش جراحی استریل
  {
    id: 'type-cons-gloves',
    name: 'دستکش جراحی استریل بدون پودر (Surgical Gloves)',
    slug: 'sterile-surgical-gloves',
    description: 'رده سوم ساختار: دستکش‌های لاتکس و نیتریل استریل جراحی در سایزهای مختلف.',
    parentId: 'sub-cons-wound',
    parentName: 'ملزومات پانسمان، جراحی و کنترل عفونت',
    domain: 'consumables',
    code: 'TYP-07-WOUND-01',
    path: 'ملزومات مصرفی و بهداشتی درمانی > ملزومات پانسمان، جراحی و کنترل عفونت > دستکش جراحی استریل بدون پودر (Surgical Gloves)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 38,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeConsumableFields([
      { name: 'سایز دستکش', type: 'select', required: true, options: ['سایز 6.5', 'سایز 7', 'سایز 7.5', 'سایز 8', 'سایز 8.5'], helpText: 'سایزبندی استاندارد جراحی' },
      { name: 'جنس دستکش', type: 'select', required: true, options: ['لاتکس طبیعی بدون پودر', 'نیتریل ضدحساسیت', 'پلی‌ایزوپرن مصنوعی'], helpText: 'متریال ساخت دستکش' },
    ]),
    defaultFieldsBackup: makeConsumableFields([
      { name: 'سایز دستکش', type: 'select', required: true, options: ['سایز 6.5', 'سایز 7', 'سایز 7.5', 'سایز 8', 'سایز 8.5'], helpText: 'سایزبندی استاندارد جراحی' },
      { name: 'جنس دستکش', type: 'select', required: true, options: ['لاتکس طبیعی بدون پودر', 'نیتریل ضدحساسیت', 'پلی‌ایزوپرن مصنوعی'], helpText: 'متریال ساخت دستکش' },
    ]),
  },

  // ==========================================================================
  // CATEGORY 8: تجهیزات هتلینگ و پشتیبانی بستری بیمار (رده اول اکسل)
  // ==========================================================================
  {
    id: 'cat-hospital-general',
    name: 'تجهیزات هتلینگ و پشتیبانی بستری بیمار',
    slug: 'hospital-bedside-general-equipment',
    description: 'رده اول ساختار: تخت‌های الکتریکی بستری و ICU، برانکاردها، ویلچرها و سیستم‌های گاز طبی بالای سر بیمار.',
    parentId: undefined,
    parentName: undefined,
    domain: 'general_hospital',
    code: 'CAT-08-HOTEL',
    path: 'تجهیزات هتلینگ و پشتیبانی بستری بیمار',
    isCustom: false,
    isLeaf: false,
    itemsCount: 56,
    isActive: true,
    createdAt: '۱۴۰۱/۰۱/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Category has no fields
  },

  // --------------------------------------------------------------------------
  // SUBCATEGORY 8.1: تخت‌ها و سیستم‌های انتقال بیمار (رده دوم اکسل)
  // --------------------------------------------------------------------------
  {
    id: 'sub-gen-beds',
    name: 'تخت‌ها و سیستم‌های انتقال بیمار',
    slug: 'hospital-beds-transport',
    description: 'رده دوم ساختار: تخت‌های بستری الکتریکی سه‌شکن، تخت‌های ICU/CCU، برانکارد و ویلچر.',
    parentId: 'cat-hospital-general',
    parentName: 'تجهیزات هتلینگ و پشتیبانی بستری بیمار',
    domain: 'general_hospital',
    code: 'SUB-08-BEDS',
    path: 'تجهیزات هتلینگ و پشتیبانی بستری بیمار > تخت‌ها و سیستم‌های انتقال بیمار',
    isCustom: false,
    isLeaf: false,
    itemsCount: 36,
    isActive: true,
    createdAt: '۱۴۰۱/۰۲/۰۵',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: [], // Subcategory has no fields
  },

  // TYPE 8.1.1: تخت بستری الکتریکی سه‌شکن
  {
    id: 'type-bed-electric',
    name: 'تخت بستری الکتریکی سه‌شکن بیمارستانی (Electric Bed)',
    slug: 'electric-hospital-bed',
    description: 'رده سوم ساختار: تخت بستری مجهز به موتورهای برقی تنظیم زاویه پشتی، زیرپا و ارتفاع کل تخت.',
    parentId: 'sub-gen-beds',
    parentName: 'تخت‌ها و سیستم‌های انتقال بیمار',
    domain: 'general_hospital',
    code: 'TYP-08-BEDS-01',
    path: 'تجهیزات هتلینگ و پشتیبانی بستری بیمار > تخت‌ها و سیستم‌های انتقال بیمار > تخت بستری الکتریکی سه‌شکن بیمارستانی (Electric Bed)',
    isCustom: false,
    isLeaf: true,
    itemsCount: 22,
    isActive: true,
    createdAt: '۱۴۰۱/۰۳/۱۰',
    updatedAt: '۱۴۰۳/۰۵/۰۱',
    fields: makeDeviceFields([
      { name: 'تعداد موتورهای الکتریکی (لیناک/دوات)', type: 'select', required: true, options: ['3 موتوره', '4 موتوره با پوزیشن ترندلنبرگ'], helpText: 'تعداد محرک‌های الکترومکانیکی' },
      { name: 'قابلیت ترندلنبرگ و معکوس (Trendelenburg)', type: 'boolean', required: true, helpText: 'شیب طولی تخت جهت وضعیت‌های احیا و شوک' },
      { name: 'کنترل پنل پرستار روی بدساید (Nurse Control)', type: 'boolean', required: true, helpText: 'قفل عملکرد حرکتی توسط پرستار' },
    ]),
    defaultFieldsBackup: makeDeviceFields([
      { name: 'تعداد موتورهای الکتریکی (لیناک/دوات)', type: 'select', required: true, options: ['3 موتوره', '4 موتوره با پوزیشن ترندلنبرگ'], helpText: 'تعداد محرک‌های الکترومکانیکی' },
      { name: 'قابلیت ترندلنبرگ و معکوس (Trendelenburg)', type: 'boolean', required: true, helpText: 'شیب طولی تخت جهت وضعیت‌های احیا و شوک' },
      { name: 'کنترل پنل پرستار روی بدساید (Nurse Control)', type: 'boolean', required: true, helpText: 'قفل عملکرد حرکتی توسط پرستار' },
    ]),
  },
];
