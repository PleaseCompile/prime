export interface DatabaseEvent {
    id: number;
    title: string;
    description: string;
    image_url?: string | null;
    order_index: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export interface DatabaseChoice {
    id: string;
    event_id: number;
    choice_id: string;
    text: string;
    economy: number;
    quality_of_life: number;
    environment: number;
    inequality: number;
    stability: number;
    created_at: string;
}

export interface EventWithChoices extends DatabaseEvent {
    choices: DatabaseChoice[];
}
