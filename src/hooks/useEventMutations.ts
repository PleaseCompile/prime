import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { GameEvent, Choice } from '@/types/game';

interface MutationResult {
    success: boolean;
    error?: string;
    id?: number;
}

export function useEventMutations() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Create a new event with choices
    const createEvent = useCallback(async (event: Omit<GameEvent, 'id'>): Promise<MutationResult> => {
        setIsLoading(true);
        setError(null);

        try {
            // Insert event
            const { data: eventData, error: eventError } = await supabase
                .from('events')
                .insert({
                    title: event.title,
                    description: event.description,
                    image_url: event.imageUrl || null,
                    order_index: 0,
                    is_active: true,
                })
                .select()
                .single();

            if (eventError) throw eventError;

            // Insert choices
            const choicesToInsert = event.choices.map((choice) => ({
                event_id: eventData.id,
                choice_id: choice.id,
                text: choice.text,
                economy: choice.effects.economy,
                quality_of_life: choice.effects.qualityOfLife,
                environment: choice.effects.environment,
                inequality: choice.effects.inequality,
                stability: choice.effects.stability,
            }));

            const { error: choicesError } = await supabase
                .from('choices')
                .insert(choicesToInsert);

            if (choicesError) throw choicesError;

            return { success: true, id: eventData.id };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to create event';
            setError(message);
            return { success: false, error: message };
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Update an existing event with choices
    const updateEvent = useCallback(async (id: number, event: Omit<GameEvent, 'id'>): Promise<MutationResult> => {
        setIsLoading(true);
        setError(null);

        try {
            // Update event
            const { error: eventError } = await supabase
                .from('events')
                .update({
                    title: event.title,
                    description: event.description,
                    image_url: event.imageUrl || null,
                })
                .eq('id', id);

            if (eventError) throw eventError;

            // Delete existing choices
            const { error: deleteError } = await supabase
                .from('choices')
                .delete()
                .eq('event_id', id);

            if (deleteError) throw deleteError;

            // Insert new choices
            const choicesToInsert = event.choices.map((choice) => ({
                event_id: id,
                choice_id: choice.id,
                text: choice.text,
                economy: choice.effects.economy,
                quality_of_life: choice.effects.qualityOfLife,
                environment: choice.effects.environment,
                inequality: choice.effects.inequality,
                stability: choice.effects.stability,
            }));

            const { error: choicesError } = await supabase
                .from('choices')
                .insert(choicesToInsert);

            if (choicesError) throw choicesError;

            return { success: true, id };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to update event';
            setError(message);
            return { success: false, error: message };
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Soft delete an event
    const deleteEvent = useCallback(async (id: number): Promise<MutationResult> => {
        setIsLoading(true);
        setError(null);

        try {
            const { error: deleteError } = await supabase
                .from('events')
                .update({ is_active: false })
                .eq('id', id);

            if (deleteError) throw deleteError;

            return { success: true };
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to delete event';
            setError(message);
            return { success: false, error: message };
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Get a single event by ID
    const getEvent = useCallback(async (id: number): Promise<GameEvent | null> => {
        try {
            // Fetch event
            const { data: eventData, error: eventError } = await supabase
                .from('events')
                .select('*')
                .eq('id', id)
                .single();

            if (eventError) throw eventError;

            // Fetch choices
            const { data: choicesData, error: choicesError } = await supabase
                .from('choices')
                .select('*')
                .eq('event_id', id);

            if (choicesError) throw choicesError;

            // Transform to game format
            const choices: Choice[] = (choicesData || [])
                .sort((a, b) => a.choice_id.localeCompare(b.choice_id))
                .map((choice) => ({
                    id: choice.choice_id,
                    text: choice.text,
                    effects: {
                        economy: choice.economy,
                        qualityOfLife: choice.quality_of_life,
                        environment: choice.environment,
                        inequality: choice.inequality,
                        stability: choice.stability,
                    },
                }));

            return {
                id: eventData.id,
                title: eventData.title,
                description: eventData.description,
                imageUrl: eventData.image_url || undefined,
                choices,
            };
        } catch (err) {
            console.error('Error fetching event:', err);
            return null;
        }
    }, []);

    return {
        createEvent,
        updateEvent,
        deleteEvent,
        getEvent,
        isLoading,
        error,
    };
}
