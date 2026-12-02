import { useEffect, useState } from 'react'
import './App.css'

function App() {
  //console.log("App component is running!")
  const [shifts, setShifts] = useState([])

  //Load CSV file
  useEffect(() => {
    //console.log("useEffect started!")
    fetch(`${import.meta.env.BASE_URL}data.csv`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      return response.text();
    })
    .then(data => {
      //Seperate data by rows
      const rows = data.trim().split(/\r?\n/)

      //Seperate headers by column
      const headers = rows[0].split(",")

      //
      const parsedData = rows.slice(1).map(row => {
        const values = row.split(",")
        const shift = {}

        headers.forEach((header, index) => {
          shift[header] = values[index]
        })

        return shift
      })

      //
      setShifts(parsedData)
      console.log("CSV loaded!")
    })
    //Set error handling in case CSV not loaded
    .catch(error => {
      console.error("Error loading CSV: ", error);
    })
  }, [])

  //Handle actions of reservation buttons
  function handleAction(id) {
    setShifts(previousShifts =>
      previousShifts.map(shift => {
        if (shift.ID !== id) {
          return shift;
        }
        if (shift.Status === "Varaa") {
          return {
            ...shift,
            Reservations: Number(shift.Reservations) + 1,
            Status: "Poista varaus"
          }
        }
        else {
          return {
            ...shift,
            Reservations: Number(shift.Reservations) - 1,
            Status: "Varaa"
          }
        }
      })
    )
  }

  return (
    <>
      {/*Header*/}
      <section id="header">
        {/*Placeholder for a logo*/}
        <p>Logo tähän!</p>
        
        {/*Active user indication*/}
        <p>Käyttäjä!</p>
      </section>

      {/*Line seperator*/}
      <div className="ticks"></div>

      {/*Listing of available shifts*/}
      <section id="center">
        <div>
          <h2>Varauslista</h2>

          {/*Headers of the list*/}
          <ul id='listHeaders'>
            <li><b>Päivämäärä</b></li>
            <li><b>Aika</b></li>
            <li><b>Sijainti</b></li>
            <li><b>Varaukset</b></li>
            {/*Header alignment helper*/}
            <li></li>
          </ul>
          {/*Create a list from CSV data*/}
          <ul className="itemList">
            {shifts.map((shift, index) => (
              <li key={shift.ID || index}>
                <strong>{shift.Name}</strong>
                <div>{shift.Date}</div>
                <div>{shift.Time}</div>
                <div>{shift.Location}</div>
                <div>
                  {shift.Reservations}
                  <p>/</p>
                  {shift.Maximum}
                </div>
                {/*Show a button based on the status of reservation*/}
                <div>
                  {shift.Status === "Varaa" ? (
                    <button
                    type="button"
                    className="reserve-button"
                    onClick={() => handleAction(shift.ID)}
                    >
                      Varaa
                    </button>
                  ) : shift.Status === "Poista varaus" ? (
                  <button
                    type="button"
                    className="unreserve-button"
                    onClick={() => handleAction(shift.ID)}
                  >
                    Poista varaus
                  </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="ticks"></div>

      {/*Space for bottom of page*/}
      <section id="spacer"></section>
    </>
  )
}

export default App
