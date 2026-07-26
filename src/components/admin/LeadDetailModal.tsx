import { Lead } from '../../types/lead';
import { X } from 'lucide-react';

interface LeadDetailModalProps {
  lead: Lead;
  onClose: () => void;
  onStatusChange: (id: string, status: string) => void;
}

export function LeadDetailModal({ lead, onClose, onStatusChange }: LeadDetailModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between shrink-0">
          <h2 className="text-xl font-semibold text-neutral-900">Lead Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full transition-colors">
            <X size={20} className="text-neutral-500" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-neutral-500 mb-1">Name</p>
              <p className="font-medium text-neutral-900">{lead.name}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Phone</p>
              <p className="font-medium text-neutral-900">{lead.phone}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Location</p>
              <p className="font-medium text-neutral-900">{lead.location}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Property Type</p>
              <p className="font-medium text-neutral-900">{lead.propertyType}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Budget</p>
              <p className="font-medium text-neutral-900">{lead.budget}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Tenant Type</p>
              <p className="font-medium text-neutral-900">{lead.tenantType}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Furnishing</p>
              <p className="font-medium text-neutral-900">{lead.furnishing}</p>
            </div>
            <div>
              <p className="text-sm text-neutral-500 mb-1">Move-in Date</p>
              <p className="font-medium text-neutral-900">{lead.moveInDate}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-sm text-neutral-500 mb-1">Additional Requirements</p>
              <p className="font-medium text-neutral-900 bg-neutral-50 p-4 rounded-lg border border-neutral-100 whitespace-pre-wrap text-sm leading-relaxed">
                {lead.requirements || 'None'}
              </p>
            </div>
            
            <div className="sm:col-span-2 pt-4 border-t border-neutral-100">
              <label className="block text-sm font-medium text-neutral-700 mb-2">Update Status</label>
              <select
                value={lead.status}
                onChange={(e) => onStatusChange(lead.id, e.target.value)}
                className="w-full sm:w-auto px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white shadow-sm"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Site Visit Scheduled">Site Visit Scheduled</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
