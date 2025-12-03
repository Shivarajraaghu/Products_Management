import React, { useState } from "react";
let data = [
  {
    id: 101,
    imgUrl:
      "https://tse2.mm.bing.net/th/id/OIP.b0-bGHrvp9AA_nRd6T8vagHaEK?pid=Api&P=0&h=180",
    name: "Bryine",
    price: 399,
    rating: 4.5,
    qty: 0,
    availability:0
  },
  {
    id: 102,
    imgUrl:
      "https://up.yimg.com/ib/th/id/OIP._rH1EREy3WwrS6_kKTke7wHaE7?pid=Api&rs=1&c=1&qlt=95&w=168&h=111",
    name: "Cheese burust pizza",
    price: 290,
    rating: 4.5,
    qty: 0,
    availability:11
  },
  {
    id: 103,
    imgUrl:
      "https://up.yimg.com/ib/th/id/OIP.bODTtQjSbrMEOk4w4e_JugHaEK?pid=Api&rs=1&c=1&qlt=95&w=187&h=105",
    name: "Veggie Delight Sandwich",
    price: 190,
    rating: 4.5,
    qty: 0,
    availability:23
  },
];
export default function Product() {
  let [items, setproducts] = useState(data);
  let [isUserLogged, setIsUserLogged] = useState(false);


  function handle(id) {
    let updatedarr = [];
    for (let item of items) {
      if (item.id === id) {
        let newobj = { ...item, qty: item.qty + 1 };
        updatedarr.push(newobj);
      } else {
        updatedarr.push(item);
      }
    }
    setproducts(updatedarr);
  }

  function handleDec(id) {
    let updatedarr = items.map((item) => {
      if (item.id === id)
        return { ...item, qty: item.qty > 0 ? item.qty - 1 : 1 };
      else return item;
    });
    setproducts(updatedarr);
  }

  function totalPrice() {
    let total = 0;
    for (let item of items) {
      total = total + item.qty * item.price
    }
    return total;
  }

  function loggedIN() {
    setIsUserLogged(true);
  }
  function loggedOut() {
    setIsUserLogged(false);
  }
  return (
    <>
      <nav className='navbar navbar-dark bg-dark'>
        <div className="container-fluid">
          <a href="#" className='navbar-brand text-white'>React Application</a>
          <div>
            <div className='search'>search</div>
          </div>
          <div>
            <button className='btn btn-dark me-2'>About</button>
            <button className='btn btn-dark me-2'>Contact</button>
            {isUserLogged ? <button className='btn btn-dark' onClick={loggedOut}>Logout</button> : <button className='btn btn-dark' onClick={loggedIN}>Login</button>}
          </div>
        </div>
      </nav>

      <div className="container-fluid">
        <div className="row">
          <div className="col">
            <h1>Products list</h1>
            {isUserLogged ? <h1>Welcome User</h1> : <h1>Welcome Guest</h1>}


            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur
              veritatis ullam adipisci rerum natus quae dolorem deleniti illo
              tempore fugit maiores est quam sed maxime ipsum vero, accusamus
              fuga quisquam dignissimos. Et ea ipsam quidem! Adipisci fugiat at
              molestiae voluptates, ad vel? Cupiditate corrupti delectus
              expedita nulla saepe minima optio.
            </p>
            <button className="btn btn-primary">Checkout</button>
          </div>
        </div>
      </div>
      {isUserLogged &&
        <section>
          <table className="table text-center mt-5">
            <thead>
              <tr className="bg-success text-white">
                <th>Id</th>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Qty</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                let { id, name, imgUrl, price, qty, availability} = item;
                return (
                  <tr>
                    <td>{id}</td>
                    <td>
                      <img src={imgUrl} alt="" height={50} width={50} />
                    </td>
                    <td>{name}</td>
                    <td>&#8377;{price} /-</td>
                    <td>
                      {
                       ( availability==0)&&<h4 className="text-danger">{availability}  stock is empty</h4>
                      }
                      {
                        (availability>1 && availability<=15) &&<h4 className="text-warning">{availability}  stock is above to end</h4>
                      }
                      {
                        (availability>16 && availability<=150) &&<h4 className="text-success">{availability}  stock is available</h4>
                      }
                    </td>
                    <td>
                      <button
                        className="btn"
                        onClick={() => {
                          handleDec(id);
                        }}
                      >
                        ➖
                      </button>
                      {qty}
                      <button
                        className="btn"
                        onClick={() => {
                          handle(id);
                        }}
                      >
                        ➕
                      </button>
                    </td>
                    <td>&#8377;{price * qty} /-</td>
                  </tr>
                );
              })}
            </tbody>
            <tr>
              <td colSpan={5}></td>
              <td className="fw-bold">Total Price:-</td>
              <td className="fw-bold text-danger">&#8377;{totalPrice()} /-</td>
            </tr>
          </table>
        </section>}
    </>
  );
}

