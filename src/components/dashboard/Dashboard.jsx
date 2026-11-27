/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import "./Dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import { getSignData, getTopUsers } from "../../redux/actions/signdataaction";
import ChartComp from "./Chart/ChartComp";

import GoldTrophy from "../../assests/gold.png";
import SilverTrophy from "../../assests/silver.png";
import BronzeTrophy from "../../assests/bronze.png";
import NoData from "../../assests/No-data.svg";

import { quote } from "../../data/quotes";
import Spinner from "../Spinner/Spinner";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const dispatch = useDispatch();
 
  const navigate = useNavigate();

  const { loading: authLoader ,accessToken } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!authLoader && !accessToken) {
      navigate("/");
    }
    dispatch(getSignData());
    dispatch(getTopUsers());
  }, [accessToken, authLoader, navigate,dispatch]);

  useEffect(() => {
    dispatch(getSignData());
    dispatch(getTopUsers());
  }, [dispatch]);

  const { signDataList, loading } = useSelector((state) => state.signData);

  const { topUsers } = useSelector((state) => state.topUsers);

  //create a new object array which contains only signs performed array
  const list = signDataList
    .map((data) => data.signsPerformed)
    .reduce((acc, val) => acc.concat(val), []);

  //add the counts of same sign values
  const newData = [];
  for (let i = 0; i < list.length; i++) {
    const foundIndex = newData.findIndex(
      (d) => d.SignDetected === list[i].SignDetected
    );
    if (foundIndex === -1) {
      newData.push({ ...list[i] });
    } else {
      newData[foundIndex].count += list[i].count;
    }
  }

  const TopFiveSignsObject = newData
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div className="signlang_dashboard-container container">
      <header className="signlang_page-head">
        <span className="eyebrow">Dashboard</span>
        <h1>Your learning progress</h1>
        <p>Practice time, your most-used signs and the community leaderboard.</p>
      </header>

      {!(loading || authLoader) ? (
        signDataList.length > 0 ? (
          <div className="signlang_dashboard-grid">
            <section className="signlang_dash-card signlang_dash-card--chart">
              <ChartComp signDataList={signDataList} />
            </section>

            <section className="signlang_dash-card signlang_leader-board">
              <h2>Our Top Users</h2>
              <ol className="signlang_toprank-box">
                {topUsers.map((user, index) => (
                  <li className="signlang_tank-row" key={index * 786}>
                    <span className="signlang_rank">{user.rank}</span>
                    <h3>{user.username}</h3>
                    {user.rank <= 3 && (
                      <img
                        src={
                          user.rank === 1
                            ? GoldTrophy
                            : user.rank === 2
                            ? SilverTrophy
                            : BronzeTrophy
                        }
                        alt={`Rank ${user.rank} trophy`}
                      />
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section className="signlang_dash-card signlang_sign-table">
              <h2>Your Most Practiced Signs</h2>

              <table>
                <thead>
                  <tr>
                    <th className="table-heading">#</th>
                    <th className="table-heading">Sign</th>
                    <th className="table-heading">Frequency</th>
                  </tr>
                </thead>
                <tbody>
                  {TopFiveSignsObject.map((data, i) => (
                    <tr key={i * 111} className="sign-row">
                      <td>{i + 1}</td>
                      <td>{data.SignDetected}</td>
                      <td>{data.count} times</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="signlang_dash-card signlang_quotes-box">
              <h2>Quote of the Day</h2>
              <blockquote>{quote.quote}</blockquote>
            </section>
          </div>
        ) : (
          <div className="signlang__nodata-cont signlang_dash-card">
            <img src={NoData} alt="" />
            <h3>No data to display yet</h3>
            <p>Go to the Learn page and practice a few signs to see your progress here.</p>
          </div>
        )
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default Dashboard;
