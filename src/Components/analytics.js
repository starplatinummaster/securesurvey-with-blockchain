import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Logo from '../Assets/Logo_2.png';
import BannerBackground from "../Assets/home-banner-background.png";
import { Pie, Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale, BarElement, LinearScale, LineElement, PointElement } from 'chart.js';

// Registering chart.js components
ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, BarElement, LinearScale, LineElement, PointElement);

const SurveyRating = () => {
  const { surveyId } = useParams();
  const [avgRating, setAvgRating] = useState(0);
  const [chartData, setChartData] = useState(null);
  const [chartData1, setChartData1] = useState(null);
  const [chartData2, setChartData2] = useState(null);
  const [options, setOptions] = useState([]);
  const [options1, setOptions1] = useState([]);
  const [options2, setOptions2] = useState([]);
  const SURVEY_1_QUESTION_ID = 369435906932737;
  const SURVEY_2_QUESTION_ID = 369435906932738;
  const SURVEY_3_QUESTION_ID = 369435906932739;

  useEffect(() => {
    const fetchAverageRating = async () => {
      try {
        const response = await fetch('http://localhost:8090/fdb/whitefield/water-crisis/query', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            "select": ["(avg ?nums)"],
            "where": [["?response", "response/rating", "?nums"]]
          }),
        });
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`);
        }
        const data = await response.json();
        const rating = data[0] || 0;
        setAvgRating(Math.round(rating));
      } catch (error) {
        console.error('Error fetching average rating:', error);
      }
    };

    const fetchSurveyResults = async (questionId, setter, setterOptions) => {
      try {
        const response = await fetch('http://localhost:8090/fdb/whitefield/water-crisis/query', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            "selectDistinct": ["?answer", "(count (distinct ?response))"],
            "from": "response",
            "where": [["?response", "response/questions", questionId], ["?response", "response/answer", "?answer"]],
            "groupBy": ["?answer"]
          }),
        });
        if (!response.ok) {
          throw new Error(`Error: ${response.statusText}`);
        }
        const data = await response.json();
        const labels = Object.keys(data);
        const counts = labels.map(label => data[label][0][1]);
        const optionsArray = labels.map(label => label.replace(/^\["|"\]$/g, ''));

        setter({
          labels: optionsArray,
          datasets: [
            {
              label: 'Survey Responses',
              data: counts,
              backgroundColor: ['#4A90E2', '#F5A623', '#7ED321', '#F8E71C', '#9013FE'] // ['#003060', '#dea71c'],
            },
          ],
        });
        setterOptions(optionsArray);
      } catch (error) {
        console.error('Error fetching survey results:', error);
      }
    };

    fetchAverageRating();
    fetchSurveyResults(SURVEY_1_QUESTION_ID, setChartData, setOptions);
    fetchSurveyResults(SURVEY_2_QUESTION_ID, setChartData1, setOptions1);
    fetchSurveyResults(SURVEY_3_QUESTION_ID, setChartData2, setOptions2);
  }, [surveyId]);

  return (
    <>
      <header className="header">
        <img src={Logo} alt="Logo" className="logo" />
        <h2 className="register-heading">Quick Glance</h2>
      </header>
      <div className="home-bannerImage-container">
        <img src={BannerBackground} alt="Banner Background" />
      </div>
      <div className="avg-rating">
        {'★'.repeat(avgRating)}{'☆'.repeat(10 - avgRating)}
      </div><br />
      <h3>How often do you face water supply issues?</h3>
      <div className="chart-container" style={{ width: '300px', height: '300px' }}>
        {chartData ? (
          <Pie data={chartData} options={{ plugins: { tooltip: { callbacks: { label: (tooltipItem) => `${options[tooltipItem.dataIndex]}: ${tooltipItem.raw} people chose this option` } } } }} />
        ) : (
          <p>No data available for this survey.</p>
        )}
      </div><br></br> <br></br> <br></br> <br></br>

      <h3>What is your primary source of water?</h3>
      <div className="chart-container" style={{ width: '300px', height: '300px' }}>
        {chartData1 ? (
          <Bar data={chartData1} options={{ responsive: true, plugins: { tooltip: { callbacks: { label: (tooltipItem) => `${options1[tooltipItem.dataIndex]}: ${tooltipItem.raw} people chose this option` } } } }} />
        ) : (
          <p>No data available for this survey.</p>
        )}
      </div>
      <h3>Do you use a water purifier in your household?</h3>
      <div className="chart-container" style={{ width: '300px', height: '300px' }}>
        {chartData2 ? (
          <Pie data={chartData2} options={{ plugins: { tooltip: { callbacks: { label: (tooltipItem) => `${options2[tooltipItem.dataIndex]}: ${tooltipItem.raw} people chose this option` } } } }} />
        ) : (
          <p>No data available for this survey.</p>
        )}
      </div>
    </>
  );
};

export default SurveyRating;
