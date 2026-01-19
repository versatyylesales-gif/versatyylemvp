'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Database } from '@/lib/database.types';
import { format } from 'date-fns';

type Profile = Database['public']['Tables']['profiles']['Row'];
type Submission = Database['public']['Tables']['submissions']['Row'] & {
  wars: {
    title: string;
  };
};
type Vote = Database['public']['Tables']['votes']['Row'] & {
  submissions: {
    title: string;
    war_id: string;
  };
};

export default function ProfilePage() {
  const params = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [params.username]);

  const fetchProfile = async () => {
    try {
      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', params.username as string)
        .single();

      if (profileError) throw profileError;
      setProfile(profileData);

      // Fetch user's submissions
      const { data: submissionsData, error: submissionsError } = await supabase
        .from('submissions')
        .select(`
          *,
          wars (
            title
          )
        `)
        .eq('user_id', profileData.id)
        .order('created_at', { ascending: false });

      if (submissionsError) throw submissionsError;
      setSubmissions(submissionsData as Submission[]);

      // Fetch user's votes
      const { data: votesData, error: votesError } = await supabase
        .from('votes')
        .select(`
          *,
          submissions (
            title,
            war_id
          )
        `)
        .eq('user_id', profileData.id)
        .order('created_at', { ascending: false });

      if (votesError) throw votesError;
      setVotes(votesData as Vote[]);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">User not found</h1>
        </div>
      </div>
    );
  }

  const totalVotes = submissions.reduce((sum, sub) => sum + sub.vote_count, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-bold text-gray-900">{profile.username}</h1>
          {profile.is_admin && (
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-semibold rounded-full">
              Admin
            </span>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600">{submissions.length}</div>
            <div className="text-sm text-gray-600">Submissions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600">{totalVotes}</div>
            <div className="text-sm text-gray-600">Votes Received</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600">{votes.length}</div>
            <div className="text-sm text-gray-600">Votes Given</div>
          </div>
        </div>
      </div>

      {/* Submissions Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Submissions</h2>

        {submissions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center text-gray-600">
            No submissions yet
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {submissions.map((submission) => (
              <div key={submission.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{submission.title}</h3>

                <p className="text-sm text-gray-600 mb-3">
                  War: <strong>{submission.wars.title}</strong>
                </p>

                {submission.description && (
                  <p className="text-gray-700 mb-4 text-sm">{submission.description}</p>
                )}

                <audio controls className="w-full mb-3">
                  <source src={submission.audio_url} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-indigo-600 font-semibold">
                    {submission.vote_count} votes
                  </span>
                  <span className="text-gray-500">
                    {format(new Date(submission.created_at), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Votes Given Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Votes Given</h2>

        {votes.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center text-gray-600">
            No votes given yet
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow divide-y">
            {votes.map((vote) => (
              <div key={vote.id} className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-gray-900">{vote.submissions.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{vote.critique}</p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {format(new Date(vote.created_at), 'MMM d, yyyy')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
