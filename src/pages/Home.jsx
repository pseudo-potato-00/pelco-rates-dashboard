import { useState, useEffect } from "react";
import RatesTable from "../components/RatesTable";

export default function Home() {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // temporary placeholder — will use your hosted API later
    fetch("/pelcoRates.json")
      .then(res => res.json())
      .then(data => {
        setRates(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch rates:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-10">Loading rates...</p>;
  if (!rates) return <p className="text-center mt-10">No rates available.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        Pelco I Electricity Rates
      </h1>
      <RatesTable data={rates.rates} updated={rates.updated} />
    </div>
  );
}
