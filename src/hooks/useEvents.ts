import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { GameEvent, Choice } from '@/types/game';
import type { EventWithChoices } from '@/types/database.types';

// Transform database format to game format
function transformToGameEvent(dbEvent: EventWithChoices): GameEvent {
    return {
        id: dbEvent.id,
        title: dbEvent.title,
        description: dbEvent.description,
        imageUrl: dbEvent.image_url || undefined,
        choices: dbEvent.choices
            .sort((a, b) => a.choice_id.localeCompare(b.choice_id))
            .map((choice): Choice => ({
                id: choice.choice_id,
                text: choice.text,
                effects: {
                    economy: choice.economy,
                    qualityOfLife: choice.quality_of_life,
                    environment: choice.environment,
                    inequality: choice.inequality,
                    stability: choice.stability,
                },
            })),
    };
}

export function useEvents() {
    const [events, setEvents] = useState<GameEvent[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch all events with choices
    const fetchEvents = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            // Fetch events
            const { data: eventsData, error: eventsError } = await supabase
                .from('events')
                .select('*')
                .eq('is_active', true)
                .order('order_index', { ascending: true });

            if (eventsError) throw eventsError;

            if (!eventsData || eventsData.length === 0) {
                setEvents([]);
                return;
            }

            // Fetch choices for all events
            const eventIds = eventsData.map((e) => e.id);
            const { data: choicesData, error: choicesError } = await supabase
                .from('choices')
                .select('*')
                .in('event_id', eventIds);

            if (choicesError) throw choicesError;

            // Combine events with their choices
            const eventsWithChoices: EventWithChoices[] = eventsData.map((event) => ({
                ...event,
                choices: (choicesData || []).filter((c) => c.event_id === event.id),
            }));

            // Transform to game format
            const gameEvents = eventsWithChoices.map(transformToGameEvent);
            setEvents(gameEvents);
        } catch (err) {
            console.error('Error fetching events:', err);
            setError(err instanceof Error ? err.message : 'Failed to fetch events');
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Set up real-time subscription
    useEffect(() => {
        fetchEvents();

        // Subscribe to real-time changes on events table
        const eventsChannel = supabase
            .channel('events-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'events',
                },
                () => {
                    // Refetch all events when any change occurs
                    fetchEvents();
                }
            )
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'choices',
                },
                () => {
                    // Refetch all events when choices change
                    fetchEvents();
                }
            )
            .subscribe();

        // Cleanup subscription on unmount
        return () => {
            supabase.removeChannel(eventsChannel);
        };
    }, [fetchEvents]);

    return {
        events,
        isLoading,
        error,
        refetch: fetchEvents,
    };
}
