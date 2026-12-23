// 公開前端連線設定（僅含公開 Supabase URL / Publishable Anon Key 與 Google Client ID）
// 絕對不含 service_role key 或任何後端私鑰；權限由 Supabase RLS + SECURITY DEFINER RPC 把關。
window.QKB_CONFIG = {
  SUPABASE_URL: 'https://cowljafosekwvxithwjd.supabase.co',
  SUPABASE_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvd2xqYWZvc2Vrd3Z4aXRod2pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2NTYzODcsImV4cCI6MjA5NDIzMjM4N30.c8YXP7EXDeTOw-mJEmnYZ_DJeZv6Qt6HVDzEf8J2K_I',
  GOOGLE_CLIENT_ID: '383996846126-nnif0oek12u5iat0j61tst9hfsulv2t4.apps.googleusercontent.com',
  STORAGE_KEY: 'questioning-ability-kb-auth',
  PRIMARY_ADMIN: 'davidyeh51@gmail.com',
  SITE_TITLE: '提問能力知識庫',
  SITE_SUBTITLE: '個人・家庭・團隊共學平台｜麥肯錫架構 10 分鐘導讀'
};
