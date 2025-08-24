import { useEffect, useState } from 'react';

const useTicketDetails = (ticketId) => {
    const [TicketDetails, setTicketDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTicketDetails = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/tickets/${ticketId}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch ticket details');
                }
                const data = await response.json();
                setTicketDetails(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchTicketDetails();
    }, [ticketId]);

    return { TicketDetails, loading, error };
};

export default useTicketDetails;