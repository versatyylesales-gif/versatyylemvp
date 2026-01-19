'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Database } from '@/lib/database.types';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';
import SubmissionUpload from '@/components/SubmissionUpload';
import VoteModal from '@/components/VoteModal';

type War = Database['public']['Tables']['wars']['Row'];
type Submission = Database['public']['Tables']['submissions']['Row'] & {
  profiles: {
    username: string;
  };
};

export default function WarDetailPage() {
  const params = useParams();
  const { user, profile } = useAuth();
  const [war, setWar] = useState<War | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [voteModalSubmission, setVoteModalSubmission] = useState<Submission | null>(null);
  const [userSubmission, setUserSubmission] = useState<Submission | null>(null);

  useEffect(() => {
    fetchWarDetails();
  }, [params.id]);

  const fetchWarDetails = async () => {
    try {
      // Fetch war details
      const { data: warData, error: warError } = await supabase
        .from('wars')
        .select('*')
        .eq('id', params.id as string)
        .single();

      if (warError) throw warError;
      setWar(warData);

      // Fetch submissions with profile data
      const { data: submissionsData, error: submissionsError } = await supabase
        .from('submissions')
        .select(`
          *,
          profiles (
            username
          )
        `)
        .eq('war_id', params.id as string)
        .order('vote_count', { ascending: false });

      if (submissionsError) throw submissionsError;
      setSubmissions(submissionsData as Submission[]);

      // Check if user has already submitted
      if (user) {
        const userSub = submissionsData?.find((s) => s.user_id === user.id);
        setUserSubmission(userSub as Submission || null);
      }
    } catch (error) {
      console.error('Error fetching war details:', error);
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = () => {
    if (!user || !war) return false;
    if (userSubmission) return false;
    return war.status === 'submissions_open';
  };

  const canVote = () => {
    if (!user || !war) return false;
    return war.status === 'voting_open';
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!war) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">War not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* War Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{war.title}</h1>

        <div className="mb-6">
          <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
            war.status === 'submissions_open'
              ? 'bg-green-100 text-green-800'
              : war.status === 'voting_open'
              ? 'bg-blue-100 text-blue-800'
              : war.status === 'completed'
              ? 'bg-purple-100 text-purple-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {war.status.replace('_', ' ').toUpperCase()}
          </span>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Theme</h2>
          <p className="text-gray-700">{war.theme_prompt}</p>
        </div>

        {war.challenge_constraint && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Constraint</h2>
            <p className="text-indigo-600">{war.challenge_constraint}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
          {war.submission_deadline && (
            <div>
              <strong>Submission Deadline:</strong>{' '}
              {format(new Date(war.submission_deadline), 'MMM d, yyyy h:mm a')}
            </div>
          )}
          {war.voting_deadline && (
            <div>
              <strong>Voting Deadline:</strong>{' '}
              {format(new Date(war.voting_deadline), 'MMM d, yyyy h:mm a')}
            </div>
          )}
        </div>

        {canSubmit() && (
          <button
            onClick={() => setShowUploadModal(true)}
            className="mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700"
          >
            Submit Your Track
          </button>
        )}

        {userSubmission && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <p className="text-green-800">
              You have submitted: <strong>{userSubmission.title}</strong>
            </p>
          </div>
        )}
      </div>

      {/* Submissions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Submissions ({submissions.length})
        </h2>

        {submissions.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600">No submissions yet. Be the first!</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {submissions.map((submission) => (
              <div
                key={submission.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {submission.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">
                  by <strong>{submission.profiles.username}</strong>
                </p>

                {submission.description && (
                  <p className="text-gray-700 mb-4">{submission.description}</p>
                )}

                <audio controls className="w-full mb-4">
                  <source src={submission.audio_url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>

                <div className="flex items-center justify-between">
                  <div className="text-lg font-semibold text-indigo-600">
                    {submission.vote_count} votes
                  </div>

                  {canVote() && submission.user_id !== user?.id && (
                    <button
                      onClick={() => setVoteModalSubmission(submission)}
                      className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700"
                    >
                      Vote
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {showUploadModal && (
        <SubmissionUpload
          warId={war.id}
          onClose={() => setShowUploadModal(false)}
          onSuccess={() => {
            setShowUploadModal(false);
            fetchWarDetails();
          }}
        />
      )}

      {voteModalSubmission && (
        <VoteModal
          submission={voteModalSubmission}
          onClose={() => setVoteModalSubmission(null)}
          onSuccess={() => {
            setVoteModalSubmission(null);
            fetchWarDetails();
          }}
        />
      )}
    </div>
  );
}
