-- ==============================================================================
-- VoxAble AI: Supabase PostgreSQL Schema & Realtime Channels
-- Online AI-Assisted Adaptive Communication Platform for Speech & Hearing Accessibility
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. DIALOGUE SESSIONS TABLE
CREATE TABLE IF NOT EXISTS public.dialogue_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'anonymous_user',
    context TEXT NOT NULL DEFAULT 'general', -- 'hospital' | 'classroom' | 'emergency' | 'general'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. BIDIRECTIONAL MESSAGES TABLE (Real-time Speech & Sign Stream)
CREATE TABLE IF NOT EXISTS public.dialogue_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES public.dialogue_sessions(id) ON DELETE CASCADE,
    sender TEXT NOT NULL CHECK (sender IN ('user', 'partner', 'system')),
    sender_label TEXT NOT NULL,
    text TEXT NOT NULL,
    glosses TEXT[] DEFAULT '{}',
    confidence NUMERIC(5,2) DEFAULT 98.00,
    is_fallback BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. ADAPTIVE PHRASES & INTERACTION TELEMETRY TABLE (Personalization Engine)
CREATE TABLE IF NOT EXISTS public.adaptive_phrases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'anonymous_user',
    phrase_text TEXT NOT NULL,
    context TEXT NOT NULL DEFAULT 'general',
    glosses TEXT[] DEFAULT '{}',
    usage_count INTEGER DEFAULT 1,
    last_used_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    is_ai_generated BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, phrase_text)
);

-- 5. CLINICAL PAIN & SYMPTOM REPORTS TABLE (Hospital Mode Telemetry)
CREATE TABLE IF NOT EXISTS public.clinical_pain_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'anonymous_user',
    pain_level INTEGER CHECK (pain_level >= 0 AND pain_level <= 10) NOT NULL,
    target_region TEXT NOT NULL,
    symptoms TEXT[] DEFAULT '{}',
    transmitted_to_staff BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. AI MICRO-SURVEY & MODEL FEEDBACK TABLE (OTA Reinforcement Loop)
CREATE TABLE IF NOT EXISTS public.survey_feedback_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'anonymous_user',
    overall_clarity TEXT NOT NULL CHECK (overall_clarity IN ('Yes', 'Partially', 'No')),
    primary_challenge TEXT NOT NULL CHECK (primary_challenge IN ('Speed', 'Missing Words', 'Confusing Layout', 'Noise Interference')),
    dynamic_follow_up_choice TEXT NOT NULL,
    freeform_note TEXT,
    applied_adjustment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. ENABLE ROW LEVEL SECURITY (RLS) & PUBLIC DEMO POLICIES
ALTER TABLE public.dialogue_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dialogue_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adaptive_phrases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinical_pain_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.survey_feedback_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read/write on dialogue_sessions" ON public.dialogue_sessions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read/write on dialogue_messages" ON public.dialogue_messages FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read/write on adaptive_phrases" ON public.adaptive_phrases FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read/write on clinical_pain_reports" ON public.clinical_pain_reports FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow public read/write on survey_feedback_logs" ON public.survey_feedback_logs FOR ALL USING (true) WITH CHECK (true);

-- 8. ENABLE REALTIME BROADCASTING ON BIDIRECTIONAL MESSAGES
ALTER PUBLICATION supabase_realtime ADD TABLE public.dialogue_messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.clinical_pain_reports;
ALTER PUBLICATION supabase_realtime ADD TABLE public.adaptive_phrases;
