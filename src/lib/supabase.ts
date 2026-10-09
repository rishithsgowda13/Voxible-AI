import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-voxable.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const isSupabaseConfigured = () => {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://placeholder-voxable.supabase.co' &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'placeholder-anon-key'
  );
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Cloud Telemetry Service for VoxAble AI
 * Handles syncing messages, adaptive phrase ranking, and survey feedback to Supabase.
 */
export const SupabaseTelemetryService = {
  // 1. Sync Bidirectional Message to Cloud
  async syncMessage(message: {
    sender: 'user' | 'partner';
    senderLabel: string;
    text: string;
    glosses?: string[];
    confidence?: number;
    isFallback?: boolean;
  }) {
    if (!isSupabaseConfigured()) return { success: false, mode: 'local_fallback' };

    try {
      const { data, error } = await supabase.from('dialogue_messages').insert([
        {
          sender: message.sender,
          sender_label: message.senderLabel,
          text: message.text,
          glosses: message.glosses || [],
          confidence: message.confidence || 98.0,
          is_fallback: message.isFallback || false
        }
      ]);
      return { success: !error, error };
    } catch (err) {
      console.warn('Supabase syncMessage error:', err);
      return { success: false, error: err };
    }
  },

  // 2. Sync Adaptive Phrase Counts (Upsert)
  async syncAdaptivePhrase(phraseText: string, context: string, glosses?: string[], count = 1, isAiGenerated = false) {
    if (!isSupabaseConfigured()) return { success: false, mode: 'local_fallback' };

    try {
      const { data, error } = await supabase.from('adaptive_phrases').upsert(
        {
          user_id: 'anonymous_user',
          phrase_text: phraseText,
          context,
          glosses: glosses || [],
          usage_count: count,
          last_used_at: new Date().toISOString(),
          is_ai_generated: isAiGenerated
        },
        { onConflict: 'user_id,phrase_text' }
      );
      return { success: !error, error };
    } catch (err) {
      console.warn('Supabase syncAdaptivePhrase error:', err);
      return { success: false, error: err };
    }
  },

  // 3. Sync Clinical Pain Telemetry
  async syncPainReport(report: { level: number; region: string; symptoms: string[] }) {
    if (!isSupabaseConfigured()) return { success: false, mode: 'local_fallback' };

    try {
      const { data, error } = await supabase.from('clinical_pain_reports').insert([
        {
          user_id: 'anonymous_user',
          pain_level: report.level,
          target_region: report.region,
          symptoms: report.symptoms,
          transmitted_to_staff: true
        }
      ]);
      return { success: !error, error };
    } catch (err) {
      console.warn('Supabase syncPainReport error:', err);
      return { success: false, error: err };
    }
  },

  // 4. Sync AI Micro-Survey Feedback Log
  async syncSurveyFeedback(log: {
    overallClarity: 'Yes' | 'Partially' | 'No';
    primaryChallenge: 'Speed' | 'Missing Words' | 'Confusing Layout' | 'Noise Interference';
    dynamicFollowUpChoice: string;
    freeformNote?: string;
    appliedAdjustment?: string;
  }) {
    if (!isSupabaseConfigured()) return { success: false, mode: 'local_fallback' };

    try {
      const { data, error } = await supabase.from('survey_feedback_logs').insert([
        {
          user_id: 'anonymous_user',
          overall_clarity: log.overallClarity,
          primary_challenge: log.primaryChallenge,
          dynamic_follow_up_choice: log.dynamicFollowUpChoice,
          freeform_note: log.freeformNote,
          applied_adjustment: log.appliedAdjustment
        }
      ]);
      return { success: !error, error };
    } catch (err) {
      console.warn('Supabase syncSurveyFeedback error:', err);
      return { success: false, error: err };
    }
  }
};
