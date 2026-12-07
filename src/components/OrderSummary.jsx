import { formatKip } from "../data.js"; // use formatKip(n) for prices

// CHECKPOINT 4 — show the customer what they ordered.
// `order` looks like: { customer: { fullName, phone, ... }, items: [...], total }
// Show at least: a thank-you with the name, the items, delivery choice, and the grand total.
function OrderSummary({ order, onBackToShop }) {
  console.log("DATA FROM CHECKOUT>>", order);
  // const mockOrder = {
  //   "customer": {
  //       "fullName": "KID",
  //       "phone": "2077894167",
  //       "email": "pheeraphat@gmail.com",
  //       "province": "ນະຄອນຫຼວງວຽງຈັນ",
  //       "delivery": "ມາຮັບເອງ",
  //       "address": "",
  //       "payment": "ເງິນສົດ",
  //       "note": "ທົດລອງ",
  //       "agree": true
  //  },
  //   "items": [
  //       {
  //             "id": 2,
  //             "name": "ຜ້າໄໝ",
  //             "emoji": "🧣",
  //             "price": 150000,
  //             "category": "ເຄື່ອງນຸ່ງ",
  //             "inStock": true,
  //             "qty": 1
  //         },
  //         {
  //             "id": 3,
  //          "name": "ຜ້າໄໝ",
  //          "emoji": "🧣",
  //          "price": 150000,
  //          "category": "ເຄື່ອງນຸ່ງ",
  //          "inStock": false,
  //          "qty": 1
  //      }
  //  ],
  //  "total": 150000
// }
if (!order) return;
const { fullName, email, province, delivery, payment, note } = order.customer;
const { items, total } = order;
  return (
    <div className="summary" data-testid="summary">
      <div className="summary-icon">✅ </div>
        <h2 className="checkout-title">ສັ່ງຊື້ສຳເລັດ · Order placed</h2>
        <p className="muted"> Thank you, {order.customer.fullName}! Your order has been placed. </p>
      
      <ul className="card-list">
        {order.items.map((item) => (
          <li key={item.id} className="cart-item">
            <span className="item-image">{item.emoji}</span>
            <div className="info">
              <div className="name">{item.name} x{item.qty}</div>
              <div className="line">ລາຄາ: {formatKip(item.price * item.qty)}</div>
            </div>
          </li>
        ))}
      </ul>
        <div className ="summary-list">
          <dt>ເບີໂທ:</dt><dd>{order.customer.phone}</dd>
          <dt>ອີເມວ:</dt><dd>{order.customer.email}</dd>
          <dt>ແຂວງ:</dt><dd>{order.customer.province}</dd>
          <dt>ການຮັບສິນຄ້າ:</dt><dd>{order.customer.delivery}</dd>
          <dt>ວິທີຈ່າຍເງິນ:</dt><dd>{order.customer.payment}</dd>
        </div>
        <div className ="total">
          <span> ລວມທັງໝົດ </span>
          <b>{formatKip(order.total)}</b>
        </div>
      {/*  <p> my name is: <strong> {mockOrder.customer.fullName} </strong> </p>
      <p> my email is: <strong> {mockOrder.customer.email} </strong> </p> 
      <p className="muted">TODO — build the summary here.</p> */}
      <button className="submit-btn" onClick={onBackToShop}>← ກັບໄປຮ້ານ</button>
    </div>
  );
}

export default OrderSummary;
