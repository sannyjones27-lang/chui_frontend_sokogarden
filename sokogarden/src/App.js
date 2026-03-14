import logo from './logo.svg';
import './App.css'; 
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter as Router ,Routes,Route,Link} from 'react-router-dom'
import MpesaPayment from './components/MpesaPayment';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';


function App() {
  return (
    <Router>
    <div className="App">
      <header className="App-header">
      <h1 className='text-success'>Sokogarden-Buy and sell online</h1>
      </header>
      
      <nav className='btn btn text-black m-3'> 
      <Link className='btn btn-success text-black m-3' to='Signup'>Signup</Link>
      <Link className='btn btn-success text-black m-3' to='SignIn'>Sign in</Link>
      <Link className='btn btn-success text-black m-3' to='AddProducts'>Add Products</Link>
      <Link className='btn btn-success text-black m-3' to='GetProducts'>Get Products</Link>
      </nav>
      <nav>
      <Routes>
        <Route path='/pay' element={<MpesaPayment/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/signin' element={<SignIn/>}/>
      <Route path='/addproducts' element={<AddProducts/>}/>
      <Route path='/getproducts' element={<GetProducts/>}/>
 
      </Routes>
           </nav>
   

    </div>
      </Router>

  );
}

export default App;
