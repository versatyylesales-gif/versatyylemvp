'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Database } from '@/lib/database.types';
import { useRouter } from 'next/navigation';

type War = Database['public']['Tables']['wars']['Row'];

export default function AdminPage() {
  const { profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const [wars, setWars] = useState<War[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    theme_prompt: '',
    challenge_constraint: '',
    status: 'draft' as War['status'],
    submission_deadline: '',
    voting_deadline: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !profile?.is_admin) {
      router.push('/');
    }
  }, [profile, authLoading, router]);

  useEffect(() => {
    if (profile?.is_admin) {
      fetchWars();
    }
  }, [profile]);

  const fetchWars = async () => {
    try {
      const { data, error } = await supabase
        .from('wars')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWars(data || []);
    } catch (err) {
      console.error('Error fetching wars:', err);
    }
  };

  const handleCreateWar = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const { error: insertError } = await supabase.from('wars').insert({
        title: formData.title,
        theme_prompt: formData.theme_prompt,
        challenge_constraint: formData.challenge_constraint || null,
        status: formData.status,
        submission_deadline: formData.submission_deadline || null,
        voting_deadline: formData.voting_deadline || null,
      });

      if (insertError) throw insertError;

      setFormData({
        title: '',
        theme_prompt: '',
        challenge_constraint: '',
        status: 'draft',
        submission_deadline: '',
        voting_deadline: '',
      });
      setShowCreateForm(false);
      fetchWars();
    } catch (err: any) {
      console.error('Error creating war:', err);
      setError(err.message || 'Failed to create war');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateStatus = async (warId: string, newStatus: War['status']) => {
    try {
      const { error } = await supabase
        .from('wars')
        .update({ status: newStatus })
        .eq('id', warId);

      if (error) throw error;
      fetchWars();
    } catch (err) {
      console.error('Error updating war status:', err);
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!profile?.is_admin) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700"
        >
          {showCreateForm ? 'Cancel' : 'Create New War'}
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New War</h2>

          <form onSubmit={handleCreateWar} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Summer Vibes War"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Theme Prompt *
              </label>
              <textarea
                value={formData.theme_prompt}
                onChange={(e) => setFormData({ ...formData, theme_prompt: e.target.value })}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Create a track that captures the essence of summer..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Constraint (optional)
              </label>
              <input
                type="text"
                value={formData.challenge_constraint}
                onChange={(e) =>
                  setFormData({ ...formData, challenge_constraint: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Must use a synth lead"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as War['status'] })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="draft">Draft</option>
                  <option value="submissions_open">Submissions Open</option>
                  <option value="voting_open">Voting Open</option>
                  <option value="completed">Completed</option>
                  <option value="wildcard">Wildcard</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Submission Deadline
                </label>
                <input
                  type="datetime-local"
                  value={formData.submission_deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, submission_deadline: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Voting Deadline
                </label>
                <input
                  type="datetime-local"
                  value={formData.voting_deadline}
                  onChange={(e) =>
                    setFormData({ ...formData, voting_deadline: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Creating...' : 'Create War'}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h2 className="text-2xl font-bold text-gray-900 p-6 border-b">All Wars</h2>

        <div className="divide-y">
          {wars.map((war) => (
            <div key={war.id} className="p-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{war.title}</h3>
                  <p className="text-gray-600 mt-1">{war.theme_prompt}</p>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    war.status === 'submissions_open'
                      ? 'bg-green-100 text-green-800'
                      : war.status === 'voting_open'
                      ? 'bg-blue-100 text-blue-800'
                      : war.status === 'completed'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {war.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>

              <div className="flex space-x-2 mt-4">
                <button
                  onClick={() => handleUpdateStatus(war.id, 'draft')}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
                >
                  Draft
                </button>
                <button
                  onClick={() => handleUpdateStatus(war.id, 'submissions_open')}
                  className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded hover:bg-green-200"
                >
                  Open Submissions
                </button>
                <button
                  onClick={() => handleUpdateStatus(war.id, 'voting_open')}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded hover:bg-blue-200"
                >
                  Open Voting
                </button>
                <button
                  onClick={() => handleUpdateStatus(war.id, 'completed')}
                  className="px-3 py-1 text-sm bg-purple-100 text-purple-800 rounded hover:bg-purple-200"
                >
                  Complete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
