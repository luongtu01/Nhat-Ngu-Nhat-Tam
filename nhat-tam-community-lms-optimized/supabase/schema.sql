-- =============================================================================
-- NHẬT NGỮ NHẤT TÂM LMS v5 — PRODUCTION SCHEMA (PostgreSQL / Supabase)
-- Phân quyền 4 cấp: normal_user | admin | deputy_super_admin | super_admin
-- Lưu toàn bộ tài khoản, trạng thái thu hồi truy cập, lớp học, luyện đề & báo cáo
-- =============================================================================

CREATE TYPE public.system_role AS ENUM (
  'normal_user',
  'admin',
  'deputy_super_admin',
  'super_admin'
);
CREATE TYPE public.access_status AS ENUM ('active', 'revoked');
CREATE TYPE public.member_type AS ENUM ('student', 'teacher');
CREATE TYPE public.report_group AS ENUM ('technical_content', 'policy_privacy');
CREATE TYPE public.report_status AS ENUM ('pending', 'in_progress', 'resolved', 'rejected');

-- 1. Hồ sơ người dùng (Mặc định mọi tài khoản mới đều là normal_user & active)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  auth_provider TEXT NOT NULL DEFAULT 'email' CHECK (auth_provider IN ('id', 'direct', 'email', 'google')),
  member_type public.member_type NOT NULL DEFAULT 'student',
  system_role public.system_role NOT NULL DEFAULT 'normal_user',
  access_status public.access_status NOT NULL DEFAULT 'active',
  bio TEXT NOT NULL DEFAULT '' CHECK (char_length(bio) <= 500),
  study_goal TEXT DEFAULT '',
  profile_completed BOOLEAN NOT NULL DEFAULT FALSE,
  accepted_policy_version TEXT,
  accepted_policy_at TIMESTAMPTZ,
  last_login_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trigger: Tự động tạo profile với quyền normal_user khi user đăng ký mới
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, full_name, email, auth_provider, member_type, system_role, access_status, bio)
  VALUES (
    NEW.id,
    split_part(NEW.email, '@', 1) || '_' || substr(NEW.id::text, 1, 4),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email,
    COALESCE(NEW.raw_app_meta_data->>'provider', 'email'),
    COALESCE((NEW.raw_user_meta_data->>'member_type')::public.member_type, 'student'),
    'normal_user',
    'active',
    COALESCE(NEW.raw_user_meta_data->>'bio', '')
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Lớp học
CREATE TABLE public.classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  schedule_group TEXT NOT NULL DEFAULT 'mon_wed_fri' CHECK (schedule_group IN ('mon_wed_fri', 'tue_thu_sat')),
  schedule TEXT NOT NULL,
  teams_url TEXT NOT NULL,
  note TEXT DEFAULT '',
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Kết nối Học viên & Giáo viên vào lớp (admin, deputy_super_admin, super_admin quản lý)
CREATE TABLE public.class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  class_role public.member_type NOT NULL DEFAULT 'student',
  assigned_by UUID REFERENCES public.profiles(id),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (class_id, user_id)
);

-- 4. Ngân hàng đề thi JLPT, 介護福祉士 & 社会福祉士
CREATE TABLE public.exam_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  track TEXT NOT NULL CHECK (track IN ('jlpt', 'kaigo_fukushishi', 'shakai_fukushishi')),
  subject TEXT NOT NULL,
  question_type TEXT NOT NULL DEFAULT 'knowledge' CHECK (question_type IN ('knowledge', 'case_study')),
  select_count SMALLINT NOT NULL DEFAULT 1 CHECK (select_count IN (1, 2)),
  question_ja TEXT NOT NULL,
  options_ja JSONB NOT NULL,
  correct_indices JSONB NOT NULL,
  explanation_ja TEXT NOT NULL,
  explanation_vi TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Báo lỗi, Báo cáo vi phạm & Góp ý cải tiến app
CREATE TABLE public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  report_group public.report_group NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('app_bug', 'violation_report', 'app_feedback')),
  target_type TEXT NOT NULL,
  target_id TEXT,
  target_label TEXT,
  description TEXT NOT NULL,
  status public.report_status NOT NULL DEFAULT 'pending',
  admin_note TEXT DEFAULT '',
  handled_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS public.system_role
LANGUAGE sql STABLE SECURITY DEFINER
AS $$
  SELECT system_role FROM public.profiles WHERE id = auth.uid() AND access_status = 'active';
$$;

CREATE POLICY "profiles_select_authenticated"
  ON public.profiles FOR SELECT TO authenticated USING (true);

CREATE POLICY "profiles_update_self"
  ON public.profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id AND access_status = 'active')
  WITH CHECK (
    auth.uid() = id
    AND system_role = (SELECT system_role FROM public.profiles WHERE id = auth.uid())
    AND access_status = 'active'
  );

-- Super Admin quản lý toàn bộ tài khoản
CREATE POLICY "profiles_super_admin_manage"
  ON public.profiles FOR UPDATE TO authenticated
  USING (public.get_my_role() = 'super_admin');

-- Phó Super Admin quản lý toàn bộ trừ Super Admin (không được sửa/xóa Super Admin)
CREATE POLICY "profiles_deputy_manage_non_super"
  ON public.profiles FOR UPDATE TO authenticated
  USING (
    public.get_my_role() = 'deputy_super_admin'
    AND system_role <> 'super_admin'
  )
  WITH CHECK (
    system_role <> 'super_admin'
  );

-- Class enrollments: Admin, Phó Super Admin và Super Admin đều có quyền thêm/xóa HV & GV
CREATE POLICY "enrollments_select"
  ON public.class_enrollments FOR SELECT TO authenticated
  USING (
    user_id = auth.uid()
    OR public.get_my_role() IN ('admin', 'deputy_super_admin', 'super_admin')
  );

CREATE POLICY "enrollments_admin_manage"
  ON public.class_enrollments FOR ALL TO authenticated
  USING (public.get_my_role() IN ('admin', 'deputy_super_admin', 'super_admin'))
  WITH CHECK (public.get_my_role() IN ('admin', 'deputy_super_admin', 'super_admin'));

-- Reports
CREATE POLICY "reports_insert_own"
  ON public.reports FOR INSERT TO authenticated
  WITH CHECK (reporter_id = auth.uid());

CREATE POLICY "reports_select_scoped"
  ON public.reports FOR SELECT TO authenticated
  USING (
    reporter_id = auth.uid()
    OR public.get_my_role() IN ('super_admin', 'deputy_super_admin')
    OR (public.get_my_role() = 'admin' AND report_group = 'technical_content')
  );

CREATE POLICY "reports_update_scoped"
  ON public.reports FOR UPDATE TO authenticated
  USING (
    public.get_my_role() IN ('super_admin', 'deputy_super_admin')
    OR (public.get_my_role() = 'admin' AND report_group = 'technical_content')
  );
