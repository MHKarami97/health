import { createRouter, createWebHistory } from 'vue-router'

var DEFAULT_TITLE = 'سلامت | همراه روزانه سلامت، تغذیه، فعالیت بدنی و پیگیری پزشکی'
var DEFAULT_DESCRIPTION =
  'وب‌اپلیکیشن رایگان و فارسی سلامت برای پیگیری روزانه تغذیه و آب، فعالیت بدنی، عادت‌های سالم، پرونده پزشکی، داروها و چکاپ‌های دوره‌ای با تقویم شمسی.'
var SITE_ORIGIN = 'https://health.mhkarami97.ir'

var router = createRouter({
  history: createWebHistory(),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    {
      path: '/',
      component: () => import('@presentation/components/layout/AppShell.vue'),
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@presentation/views/DashboardView.vue'),
          meta: {
            title: DEFAULT_TITLE,
            description: DEFAULT_DESCRIPTION,
          },
        },
        {
          path: 'nutrition',
          name: 'nutrition',
          component: () => import('@presentation/views/NutritionView.vue'),
          meta: {
            title: 'تغذیه و آب روزانه | سلامت',
            description: 'ثبت وعده‌های غذایی، نوشیدنی‌ها و پیگیری اهداف تغذیه‌ای روزانه در برنامه سلامت.',
          },
        },
        {
          path: 'activity',
          name: 'activity',
          component: () => import('@presentation/views/ActivityView.vue'),
          meta: {
            title: 'فعالیت بدنی و ورزش هفتگی | سلامت',
            description: 'ثبت فعالیت‌های هوازی و قدرتی و پایش روند پیشرفت نسبت به اهداف هفتگی.',
          },
        },
        {
          path: 'medical',
          name: 'medical',
          component: () => import('@presentation/views/MedicalView.vue'),
          meta: {
            title: 'پرونده پزشکی، داروها و چکاپ‌ها | سلامت',
            description: 'مدیریت مصرف دارو، نوبت‌های پزشکی، شاخص‌های بدنی و تقویم چکاپ‌های دوره‌ای.',
          },
        },
        {
          path: 'care',
          name: 'care',
          component: () => import('@presentation/views/CareView.vue'),
          meta: {
            title: 'مراقبت از سالمند و کودک | سلامت',
            description: 'مدیریت پروفایل سالمند و کودک، کارت اضطراری، داروها، نوبت‌ها، واکسن‌ها و روند رشد روی همین دستگاه.',
          },
        },
        {
          path: 'habits',
          name: 'habits',
          component: () => import('@presentation/views/HabitsView.vue'),
          meta: {
            title: 'عادت‌ها، چک‌این روزانه و تمرین تنفس | سلامت',
            description: 'ردیابی عادت‌های سالم، ثبت وضعیت خواب، درد، استرس و انرژی و تمرین تنفس.',
          },
        },
        {
          path: 'together',
          name: 'together',
          component: () => import('@presentation/views/TogetherView.vue'),
          meta: {
            title: 'سلامت مشترک، برنامه غذایی و چالش‌ها | سلامت',
            description: 'مدیریت عادت‌ها و چالش‌های مشترک، برنامه غذایی هفتگی و لیست خرید.',
          },
        },
        {
          path: 'settings',
          name: 'settings',
          component: () => import('@presentation/views/SettingsView.vue'),
          meta: {
            title: 'تنظیمات، پروفایل و پشتیبان‌گیری | سلامت',
            description: 'تنظیمات پروفایل، اهداف سلامت، قفل برنامه، تم ظاهری و پشتیبان‌گیری JSON و ابری.',
          },
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.afterEach((to) => {
  var title = (to.meta?.title as string | undefined) || DEFAULT_TITLE
  var description = (to.meta?.description as string | undefined) || DEFAULT_DESCRIPTION
  var canonicalHref = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`

  document.title = title

  var metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc) metaDesc.setAttribute('content', description)

  var ogTitle = document.querySelector('meta[property="og:title"]')
  if (ogTitle) ogTitle.setAttribute('content', title)

  var ogDesc = document.querySelector('meta[property="og:description"]')
  if (ogDesc) ogDesc.setAttribute('content', description)

  var ogUrl = document.querySelector('meta[property="og:url"]')
  if (ogUrl) ogUrl.setAttribute('content', canonicalHref)

  var twitterTitle = document.querySelector('meta[name="twitter:title"]')
  if (twitterTitle) twitterTitle.setAttribute('content', title)

  var twitterDesc = document.querySelector('meta[name="twitter:description"]')
  if (twitterDesc) twitterDesc.setAttribute('content', description)

  var canonical = document.querySelector('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', canonicalHref)
})

export default router
