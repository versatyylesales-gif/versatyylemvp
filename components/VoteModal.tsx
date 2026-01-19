'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { Database } from '@/lib/database.types';

type Submission = Database['public']['Tables']['submissions']['Row'];

interface VoteModalProps {
  submission: Submission;
  onClose: () => void;
  onSuccess: () => void;
}

export default function VoteModal({ submission, onClose, onSuccess }: VoteModalProps) {
  const { user } = useAuth();
  const [critique, setCritique] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (critique.length < 10 || critique.length > 200) {
      setError('Critique must be between 10 and 200 characters');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const { error: voteError } = await supabase
        .from('votes')
        .insert({
          submission_id: submission.id,
          user_id: user.id,
          critique,
        });

      if (voteError) throw voteError;

      onSuccess();
    } catch (err: any) {
      console.error('Error submitting vote:', err);
      if (err.message?.includes('duplicate')) {
        setError('You have already voted for this submission');
      } else {
        setError(err.message || 'Failed to submit vote');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const remainingChars = 200 - critique.length;
  const isValid = critique.length >= 10 && critique.length <= 200;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Vote for This Track</h2>
        <p className="text-gray-600 mb-4">"{submission.title}"</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="critique" className="block text-sm font-medium text-gray-700 mb-1">
              Constructive Critique (10-200 characters) *
            </label>
            <textarea
              id="critique"
              value={critique}
              onChange={(e) => setCritique(e.target.value)}
              rows={4}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="What did you like? What could be improved?"
            />
            <div className="flex justify-between items-center mt-1">
              <p className={`text-sm ${isValid ? 'text-green-600' : 'text-gray-500'}`}>
                {critique.length} / 200 characters
              </p>
              <p className={`text-sm ${critique.length < 10 ? 'text-red-600' : 'text-gray-500'}`}>
                {critique.length < 10 ? `${10 - critique.length} more needed` : ''}
              </p>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
            <p className="text-sm text-blue-800">
              Your vote will be recorded and the submission's vote count will increase.
              Provide thoughtful feedback to help creators improve!
            </p>
          </div>

          <div className="flex space-x-3">
            <button
              type="submit"
              disabled={submitting || !isValid}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Vote'}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 px-4 py-2 bg-gray-200 text-gray-800 font-medium rounded-md hover:bg-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
