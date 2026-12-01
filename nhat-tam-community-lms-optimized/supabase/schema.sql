-- =============================================================================
-- NHẬT NGỮ NHẤT TÂM LMS v8 (v2.7.0) — PRODUCTION SCHEMA (PostgreSQL / Supabase)
-- Phân quyền 4 cấp, Tài khoản ID + Giới tính, Online Presence, Kết bạn, Chat,
-- Tương tác icon mặt cười vàng, Tự xóa bài đăng & Cấp quyền Giáo án
-- =============================================================================

CREATE TYPE public.system_role AS ENUM (
  'normal_user',
  'admin',
  'deputy_super_admin',
  'super_admin'
);
CREATE TYPE public.access_status AS ENUM ('active', 'revoked');
CREATE TYPE public.member_type AS ENUM ('student', 'teacher');
CREATE TYPE public.gender_type AS ENUM ('Nam', 'Nữ', 'Khác');
CREATE TYPE public.friendship_status AS ENUM ('pending', 'accepted', 'declined');
CREATE TYPE public.report_group AS ENUM ('technical_content', 'policy_privacy');
CREATE TYPE public.report_status AS ENUM ('pending', 'in_progress', 'resolved', 'rejected');

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL UNIQUE CHECK (username ~ '^[a-zA-Z0-9]+$'),
  full_name TEXT NOT NULL,
  gender public.gender_type NOT NULL DEFAULT 'Khác',
  member_type public.member_type,
  system_role public.system_role NOT NULL DEFAULT 'normal_user',
  access_status public.access_status NOT NULL DEFAULT 'active',
  lesson_access_approved BOOLEAN NOT NULL DEFAULT FALSE,
  is_online BOOLEAN NOT NULL DEFAULT FALSE,
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  bio TEXT NOT NULL DEFAULT '' CHECK (char_length(bio) <= 500),
  study_goal TEXT DEFAULT '',
  profile_completed BOOLEAN NOT NULL DEFAULT FALSE,
  accepted_policy_version TEXT,
  accepted_policy_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  tag TEXT NOT NULL DEFAULT 'Hỏi đáp',
  content TEXT NOT NULL,
  reactions JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  addressee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status public.friendship_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (requester_id <> addressee_id),
  UNIQUE (requester_id, addressee_id)
);

CREATE TABLE public.direct_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

CREATE TABLE public.class_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id UUID NOT NULL REFERENCES public.classes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  class_role public.member_type NOT NULL DEFAULT 'student',
  assigned_by UUID REFERENCES public.profiles(id),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (class_id, user_id)
);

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

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.class_enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS public.system_role
LANGUAGE sql STABLE SECURITY DEFINER
AS $$
  SELECT system_role FROM public.profiles WHERE id = auth.uid() AND access_status = 'active';
$$;

CREATE POLICY "posts_delete_scoped"
  ON public.posts FOR DELETE TO authenticated
  USING (
    author_id = auth.uid()
    OR public.get_my_role() IN ('super_admin', 'deputy_super_admin')
  );

CREATE POLICY "messages_insert_friends_only"
  ON public.direct_messages FOR INSERT TO authenticated
  WITH CHECK (
    sender_id = auth.uid()
    AND EXISTS (
      SELECT 1 FROM public.friendships f
      WHERE f.status = 'accepted'
        AND (
          (f.requester_id = sender_id AND f.addressee_id = receiver_id)
          OR (f.requester_id = receiver_id AND f.addressee_id = sender_id)
        )
    )
  );
