import { supabase } from './db';
import { Lead } from '../types/lead';

export async function createLead(
  leadData: Omit<Lead, 'id' | 'createdAt' | 'status'>
) {
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        name: leadData.name,
        phone: leadData.phone,
        location: leadData.location,
        property_type: leadData.propertyType,
        budget: leadData.budget,
        tenant_type: leadData.tenantType,
        furnishing: leadData.furnishing,
        move_in_date: leadData.moveInDate,
        requirements: leadData.requirements,
        status: 'New',
        source: leadData.source || 'meta_ad',
      },
    ]);

  if (error) {
    console.error('Error creating lead:', error);
    throw error;
  }

  // TODO: Implement WhatsApp notification via WhatsApp Cloud API
  // e.g. await sendWhatsAppNotification(data);

  // TODO: Implement CRM webhook integration
  // e.g. await pushToCRM(data);

  return data;
}

export async function getLeads(): Promise<Lead[]> {
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads:', error);
    throw error;
  }

  // Map snake_case columns back to camelCase for the frontend Lead type
  return (data || []).map((row: any) => ({
    id: row.id,
    name: row.name,
    phone: row.phone,
    location: row.location,
    propertyType: row.property_type,
    budget: row.budget,
    tenantType: row.tenant_type,
    furnishing: row.furnishing,
    moveInDate: row.move_in_date,
    requirements: row.requirements,
    status: row.status,
    source: row.source,
    createdAt: row.created_at,
  }));
}

export async function updateLeadStatus(id: string, status: string): Promise<void> {
  const { error } = await supabase
    .from('leads')
    .update({ status })
    .eq('id', id);

  if (error) {
    console.error('Error updating lead status:', error);
    throw error;
  }
}
