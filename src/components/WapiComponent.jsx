import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';

const WapiComponent = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Configure XML parser
  const xmlParser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    parseAttributeValue: true
  });

  const fetchWapiData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Create the XML query
      const xmlQuery = `
        <wapi>
          <TENANT>fairsteadmanageme01</TENANT>
          <USERNAME>wapi</USERNAME>
          <PASSWORD>Pfss@2025!</PASSWORD>
          <command object="case" action="get"></command>
          <command object="agents" action="get"></command>
        </wapi>
      `;

      // Prepare form data
      const formData = new URLSearchParams();
      formData.append('xml_query', xmlQuery);

      // Make the request through CORS proxy
      const response = await axios.post(
        'https://cors-anywhere.herokuapp.com/https://vcc-na14.8x8.com/WAPI/wapi.php',
        formData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-Requested-With': 'XMLHttpRequest'
          }
        }
      );

      // Parse XML response
      const parsedData = xmlParser.parse(response.data);
      setData(parsedData);

    } catch (err) {
      setError(err.message);
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWapiData();
  }, []);

  if (loading) return <div className="loading">Loading WAPI data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="wapi-container">
      <h1>WAPI Response</h1>
      <button onClick={fetchWapiData} disabled={loading}>
        {loading ? 'Loading...' : 'Refresh Data'}
      </button>
      
      {data && (
        <div className="response-container">
          <h2>Raw XML Response:</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>
          
          <h2>Processed Data:</h2>
          {data.WAPI?.REPLY?.ITEM && (
            <div className="data-grid">
              <p><strong>First ID:</strong> {data.WAPI.REPLY.ITEM.FIRSTID}</p>
              <p><strong>Last ID:</strong> {data.WAPI.REPLY.ITEM.LASTID}</p>
              <p><strong>Total:</strong> {data.WAPI.REPLY.ITEM.TOTAL}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WapiComponent;