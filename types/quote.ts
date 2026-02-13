export type Segment = {
  id: string;
  name: string;
};

export type NewQuotePayload = {
  title: string;
  description?: string;
  segment_id: string;
  region: string;
  attachment_url?: string | null;
};
