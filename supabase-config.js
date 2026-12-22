/* ESLAM IT - cloud settings (public: publishable/anon key, safe in the browser) */
window.SUPABASE_CONFIG = {
  url: "https://lvqtyuucbhrstkdfaqie.supabase.co",
  anonKey: "sb_publishable_TOFIc2xeI9Ou3YiVXIaBng_vIHa3NMA",
  /* حساب العرض التجريبي: حساب منفصل تماماً، بياناته وهمية، وممنوع عليه الكتابة من قاعدة البيانات نفسها */
  demoEmail: "eslamit.demo@gmail.com",
  demoPass: "DemoView2026!",
  demoUserId: "5def2561-c28c-4f24-b201-e29ff27df3ef",
  /* الحساب الأساسي (صاحب التطبيق): أزرار النسخ الاحتياطي بتظهر له هو بس */
  adminUserId: "9a00e038-b976-4ba9-834a-1bf6e4bf716a",
  /* حساب المشاهدة (viewer): يقرا بيانات صاحب التطبيق بس، وممنوع عليه أي كتابة */
  viewerUserIds: ["40cb5ad0-3f32-4eae-a58b-a1ee2f7e7fc3"],
  /* الدومين اللي بيتكمّل لو المستخدم كتب يوزرنيم من غير @ */
  loginDomain: "eslam-it.invalid"
};
