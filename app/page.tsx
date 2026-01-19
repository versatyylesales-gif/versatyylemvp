'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Database } from '@/lib/database.types';
import { format } from 'date-fns';

type War = Database['public']['Tables']['wars']['Row'];

export default function Home() {
  const [wars, setWars] = useState<War[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    fetchWars();
  }, []);

  const fetchWars = async () => {
    try {
      const { data, error } = await supabase
        .from('wars')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWars(data || []);
    } catch (error) {
      console.error('Error fetching wars:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredWars = wars.filter((war) => {
    if (filter === 'active') {
      return war.status === 'submissions_open' || war.status === 'voting_open';
    }
    if (filter === 'completed') {
      return war.status === 'completed';
    }
    return true;
  });

  const getStatusBadge = (status: War['status']) => {
    const badges = {
      draft: 'bg-gray-100 text-gray-800',
      submissions_open: 'bg-green-100 text-green-800',
      voting_open: 'bg-blue-100 text-blue-800',
      completed: 'bg-purple-100 text-purple-800',
      wildcard: 'bg-yellow-100 text-yellow-800',
    };

    const labels = {
      draft: 'Draft',
      submissions_open: 'Submissions Open',
      voting_open: 'Voting Open',
      completed: 'Completed',
      wildcard: 'Wildcard',
    };

    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">Loading wars...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Creative Wars</h1>
        <p className="text-lg text-gray-600 mb-6">
          Compete in themed music creation challenges. Submit your AI-generated tracks and vote for the best!
        </p>

        <div className="flex space-x-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md font-medium ${
              filter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Wars
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-md font-medium ${
              filter === 'active'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-md font-medium ${
              filter === 'completed'
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {filteredWars.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No wars found.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredWars.map((war) => (
            <Link
              key={war.id}
              href={`/wars/${war.id}`}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
            >
              <div className="mb-4">
                {getStatusBadge(war.status)}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-2">{war.title}</h2>

              <p className="text-gray-600 mb-4 line-clamp-3">{war.theme_prompt}</p>

              {war.challenge_constraint && (
                <p className="text-sm text-indigo-600 mb-4">
                  <strong>Constraint:</strong> {war.challenge_constraint}
                </p>
              )}

              <div className="text-sm text-gray-500 space-y-1">
                {war.submission_deadline && (
                  <p>
                    <strong>Submit by:</strong>{' '}
                    {format(new Date(war.submission_deadline), 'MMM d, yyyy h:mm a')}
                  </p>
                )}
                {war.voting_deadline && (
                  <p>
                    <strong>Vote by:</strong>{' '}
                    {format(new Date(war.voting_deadline), 'MMM d, yyyy h:mm a')}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
