import './App.css';
import React, {useState } from 'react';
import Navbar from './Components/Navbar';
import News from './Components/News';
import About from './Components/about';
import { Route, Switch, BrowserRouter } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar'

const App =(props)=>{
  // pageSize = 8
  // apiKey=process.env.REACT_APP_NEWS_API
  const[progress, setProgress]=useState('white')
 
    return (
      <div>
        <BrowserRouter>
          <Navbar/>
          <div style={{ paddingTop: '31px' }}>
            <LoadingBar
        color='red'
        progress={progress}
       
      />
            <Switch>
              <Route exact path="/">
                <News setProgress={setProgress} key="home" country="us" category="general" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/general">
                <News setProgress={setProgress} key="general" country="us"  category="general" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/sports">
                <News setProgress={setProgress} key='sports' country="us"  category="sports" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/technology">
                <News setProgress={setProgress} key='technology' country="us"  category="technology" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/business">
                <News setProgress={setProgress} key='business' country="us"  category="business" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/science">
                <News setProgress={setProgress} key="science" country="us"  category="science" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/entertainment">
                <News setProgress={setProgress} key="entertainment" country="us" category="entertainment" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/health">
                <News setProgress={setProgress} key="health" country="us" category="health" pageSize={props.pageSize} />
              </Route>
              <Route exact path="/about">
                <About category="about"/>
              </Route>
            </Switch>
          </div>
        </BrowserRouter>
      </div>
    );
  } 
  export default App

