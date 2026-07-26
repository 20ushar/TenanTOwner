import { useEffect, useState, useMemo } from 'react';
import { AdminGate } from '../components/admin/AdminGate';
import { AdminLayout } from '../components/admin/AdminLayout';
import { LeadDetailModal } from '../components/admin/LeadDetailModal';
import { getLeads, updateLeadStatus } from '../lib/leads';
import { Lead } from '../types/lead';
import { Search, Download, Loader2 } from 'lucide-react';

export default function AdminPage() {
  return (
    <AdminGate>
      <AdminLayout>
        <AdminContent />
      </AdminLayout>
    </AdminGate>
  );
}

function AdminContent() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (error) {
      console.error('Failed to fetch leads', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateLeadStatus(id, status);
      setLeads(leads.map(lead => lead.id === id ? { ...lead, status: status as any } : lead));
      if (selectedLead?.id === id) {
        setSelectedLead({ ...selectedLead, status: status as any });
      }
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = 
        lead.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone?.includes(searchQuery) ||
        lead.location?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter ? lead.status === statusFilter : true;
      const matchesProperty = propertyTypeFilter ? lead.propertyType === propertyTypeFilter : true;
      
      return matchesSearch && matchesStatus && matchesProperty;
    });
  }, [leads, searchQuery, statusFilter, propertyTypeFilter]);

  const propertyTypes = useMemo(() => {
    const types = new Set(leads.map(l => l.propertyType));
    return Array.from(types).filter(Boolean);
  }, [leads]);

  const exportCSV = () => {
    if (filteredLeads.length === 0) return;
    
    const headers = [
      'Name', 'Phone', 'Location', 'Property Type', 'Budget', 
      'Tenant Type', 'Furnishing', 'Move-in Date', 'Requirements', 'Status', 'Date'
    ];
    
    const escapeCsv = (str: string | undefined | null) => {
      if (!str) return '""';
      const escaped = str.toString().replace(/"/g, '""');
      return `"${escaped}"`;
    };

    const rows = filteredLeads.map(lead => [
      escapeCsv(lead.name),
      escapeCsv(lead.phone),
      escapeCsv(lead.location),
      escapeCsv(lead.propertyType),
      escapeCsv(lead.budget),
      escapeCsv(lead.tenantType),
      escapeCsv(lead.furnishing),
      escapeCsv(lead.moveInDate),
      escapeCsv(lead.requirements),
      escapeCsv(lead.status),
      escapeCsv(new Date(lead.createdAt).toLocaleDateString())
    ].join(','));
    
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'New': return 'bg-blue-100 text-blue-700';
      case 'Contacted': return 'bg-purple-100 text-purple-700';
      case 'Site Visit Scheduled': return 'bg-yellow-100 text-yellow-700';
      case 'Converted': return 'bg-green-100 text-green-700';
      case 'Lost': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-neutral-200 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
        <h2 className="text-lg font-semibold text-neutral-900">Leads Management</h2>
        
        <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 sm:w-auto px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Site Visit Scheduled">Site Visit Scheduled</option>
              <option value="Converted">Converted</option>
              <option value="Lost">Lost</option>
            </select>
            
            <select
              value={propertyTypeFilter}
              onChange={(e) => setPropertyTypeFilter(e.target.value)}
              className="flex-1 sm:w-auto px-3 py-2 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white"
            >
              <option value="">All Properties</option>
              {propertyTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={exportCSV}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded-lg text-sm font-medium transition-colors"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-12 flex flex-col items-center justify-center text-neutral-400">
            <Loader2 className="animate-spin mb-2" size={24} />
            <p>Loading leads...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-12 text-center text-neutral-500">
            <p>No leads found matching your criteria.</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-neutral-50 text-neutral-500 border-b border-neutral-200">
              <tr>
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Phone</th>
                <th className="px-6 py-3 font-medium">Location</th>
                <th className="px-6 py-3 font-medium">Property Type</th>
                <th className="px-6 py-3 font-medium">Budget</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredLeads.map((lead) => (
                <tr 
                  key={lead.id} 
                  className="hover:bg-neutral-50 cursor-pointer transition-colors"
                  onClick={() => setSelectedLead(lead)}
                >
                  <td className="px-6 py-4 font-medium text-neutral-900">{lead.name}</td>
                  <td className="px-6 py-4 text-neutral-600">{lead.phone}</td>
                  <td className="px-6 py-4 text-neutral-600">{lead.location}</td>
                  <td className="px-6 py-4 text-neutral-600">{lead.propertyType}</td>
                  <td className="px-6 py-4 text-neutral-600">{lead.budget}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-neutral-500">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
