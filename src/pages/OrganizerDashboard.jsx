import { useEffect, useState } from "react";
import axios from "axios";
import OrganizerSidebar from "../components/OrganizerDashboardPage/OrganizerSidebar";
import OrganizerProfileCard from "../components/DashboardPage/OrganizerProfileCard";
import AssignedPickups from "../components/OrganizerDashboardPage/AssignedPickups";
import RequestTrashForm from "../components/OrganizerDashboardPage/RequestTrashForm";
import OrganizerStatCard from "../components/OrganizerDashboardPage/OrganizerStatCard";
import checkMark from "../assets/checkmark-seal-svgrepo-com.svg";

function OrganizerDashboard() {
  const [organizerData, setOrganizerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshPickups, setRefreshPickups] = useState(false);
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  const refreshPickupHandler = () => {
    setRefreshPickups((prev) => !prev);
  };

  useEffect(() => {
    const fetchOrganizerData = async () => {
      try {
        const result = await axios.get(`${BACKEND_URL}/api/me`, {
          withCredentials: true,
        });

        setOrganizerData(result.data);
      } catch (err) {
        if (err.response && err.response.data?.message) {
          setError(err.response.data.message);
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizerData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="min-h-screen bg-gray-300 relative overflow-hidden">
      <div className="flex min-h-screen relative z-10">
        <div className="flex-shrink-0">
          <OrganizerSidebar />
        </div>

        <div className="flex-1 p-8 space-y-6 md:ml-18 pt-16 md:pt-4">
          <div className="space-y-6">
            <OrganizerProfileCard name={organizerData.name} />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-stretch gap-6 lg:h-auto">
            <div className="w-full lg:w-auto lg:flex-shrink-0 flex">
              <RequestTrashForm refreshPickupHandler={refreshPickupHandler} />
            </div>
            <div className="w-full lg:flex-1 flex">
              <AssignedPickups
                organizerId={organizerData._id}
                refreshTrigger={refreshPickups}
              />
            </div>
            <OrganizerStatCard
              title="Pickups Completed:"
              value={organizerData.pickupCount}
              unit="pickups"
              icon={
                <img
                  className="w-5 h-5"
                  draggable="false"
                  src={checkMark}
                  alt="checkmark icon"
                />
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrganizerDashboard;
