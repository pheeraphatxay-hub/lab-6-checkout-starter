
import { useState } from "react";
import { DELIVERY_FEE, formatKip, provinces } from "../data.js";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  province: "",
  delivery: "pickup",
  address: "",
  payment: "cash",
  notes: "",
  agree: false
};

function validate(data) {
  const errors = {};

  // Full name
  if (data.fullName.trim().length < 2) {
    errors.fullName =
      "ກະລຸນາປ້ອນຊື່ ແລະ ນາມສະກຸນ (ຢ່າງນ້ອຍ 2 ໂຕອັກສອນ)";
  }

  // Phone
  if (!/^\d{8,11}$/.test(data.phone.trim())) {
    errors.phone =
      "ກະລຸນາປ້ອນເບີໂທ 8-11 ໂຕເລກ";
  }

  // Email (optional)
  if (data.email.trim() && !/^\S+@\S+\.\S+$/.test(data.email.trim())) {
    errors.email = "ຮູບແບບອີເມວບໍ່ຖືກຕ້ອງ";
  }

  // Province
  if (!data.province.trim()) {
    errors.province = "ກະລຸນາເລືອກແຂວງ";
  }

  // Address (only for home delivery)
  if (data.delivery === "home" && !data.address.trim()) {
    errors.address = "ກະລຸນາປ້ອນທີ່ຢູ່";
  }

  // Notes length
  if (data.notes.length > 120) {
    errors.notes = "ໝາຍເຫດຕ້ອງບໍ່ເກີນ 120 ຕົວອັກສອນ";
  }

  // Agreement
  if (!data.agree) {
    errors.agree = "ກະລຸນາຢືນຢັນວ່າຂໍ້ມູນຖືກຕ້ອງ";
  }

  return errors;
}

function Checkout({ cart, total, onBack, onPlaceOrder }) {
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { value, name, type, checked } = e.target;

    setFormData((previousValue) => ({
      ...previousValue,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onPlaceOrder(formData);
  }

  const errors = submitted ? validate(formData) : {};

  const deliveryFee =
    formData.delivery === "home" ? DELIVERY_FEE : 0;

  const grandTotal = total + deliveryFee;

  return (
    <div className="checkout">
      <button
        type="button"
        className="back-link"
        onClick={onBack}
      >
        ← ກັບໄປຮ້ານ
      </button>

      <h2 className="checkout-title">
        ຂໍ້ມູນການສັ່ງຊື້ · Checkout
      </h2>

      <div className="checkout-layout">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="form-card"
        >

          {/* Full name */}
          <div className="field">
            <label htmlFor="fullName">
              ຊື່ ແລະ ນາມສະກຸນ *
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
            />

            {errors.fullName && (
              <p className="error">{errors.fullName}</p>
            )}
          </div>

          {/* Phone */}
          <div className="field">
            <label htmlFor="phone">
              ເບີໂທ *
              <span className="hint">
                (ຕົວເລກເທົ່ານັ້ນ)
              </span>
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
            />

            {errors.phone && (
              <p className="error">{errors.phone}</p>
            )}
          </div>

          {/* Email */}
          <div className="field">
            <label htmlFor="email">
              ອີເມວ
              <span className="hint">(ບໍ່ບັງຄັບ)</span>
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />

            {errors.email && (
              <p className="error">{errors.email}</p>
            )}
          </div>

          {/* Province */}
          <div className="field">
            <label htmlFor="province">ແຂວງ *</label>

            <select
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              aria-invalid={Boolean(errors.province)}
            >
              <option value="">---ເລືອກແຂວງ---</option>

              {provinces.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>

            {errors.province && (
              <p className="error">{errors.province}</p>
            )}
          </div>

          {/* Delivery */}
          <fieldset className="field">
            <legend>ການຮັບສິນຄ້າ</legend>

            <label className="choice">
              <input
                type="radio"
                name="delivery"
                value="pickup"
                checked={formData.delivery === "pickup"}
                onChange={handleChange}
              />
              ມາຮັບເອງທີ່ຮ້ານ (ຟຣີ)
            </label>

            <label className="choice">
              <input
                type="radio"
                name="delivery"
                value="home"
                checked={formData.delivery === "home"}
                onChange={handleChange}
              />
              ສົ່ງເຖິງບ້ານ (+{formatKip(DELIVERY_FEE)})
            </label>
          </fieldset>

          {/* Address */}
          {formData.delivery === "home" && (
            <div className="field">
              <label htmlFor="address">ທີ່ຢູ່ *</label>

              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                aria-invalid={Boolean(errors.address)}
              />

              {errors.address && (
                <p className="error">{errors.address}</p>
              )}
            </div>
          )}

          {/* Payment */}
          <div className="field">
            <label htmlFor="payment">
              ວິທີການຊຳລະ *
            </label>

            <select
              id="payment"
              name="payment"
              value={formData.payment}
              onChange={handleChange}
            >
              <option value="cash">ເງິນສົດ</option>
              <option value="transfer">
                ໂອນຜ່ານທະນາຄານ
              </option>
            </select>
          </div>

          {/* Notes */}
          <div className="field">
            <label htmlFor="notes">
              ໝາຍເຫດ
              <span className="hint">
                ({formData.notes.length}/120)
              </span>
            </label>

            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={120}
              value={formData.notes}
              onChange={handleChange}
              aria-invalid={Boolean(errors.notes)}
            />

            {errors.notes && (
              <p className="error">{errors.notes}</p>
            )}
          </div>

          {/* Agreement */}
          <div className="field">
            <label className="choice" htmlFor="agree">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={formData.agree}
                onChange={handleChange}
              />
              ຂ້ອຍຢືນຢັນວ່າຂໍ້ມູນຖືກຕ້ອງ *
            </label>

            {errors.agree && (
              <p className="error">{errors.agree}</p>
            )}
          </div>

          {/* Submit */}
          <button type="submit" className="submit-btn">
            ຢືນຢັນການສັ່ງຊື້
          </button>

          {submitted && Object.keys(errors).length > 0 && (
            <p className="error">
              ມີ {Object.keys(errors).length} ຊ່ອງທີ່ບໍ່ຖືກຕ້ອງ
              ກະລຸນາກວດສອບອີກຄັ້ງ
            </p>
          )}

        </form>

        {/* Order Summary */}
        <aside className="recap">
          <div className="cart-title">ສິ່ງທີ່ສັ່ງ</div>

          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <span className="emoji">{item.emoji}</span>

                <div className="info">
                  <div className="name">
                    {item.name} × {item.qty}
                  </div>

                  <div className="line">
                    {formatKip(item.price * item.qty)}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="recap-row">
            <span>ສິນຄ້າ</span>
            <span>{formatKip(total)}</span>
          </div>

          <div className="recap-row">
            <span>ຄ່າສົ່ງ</span>
            <span>{formatKip(deliveryFee)}</span>
          </div>

          <div className="total">
            <span>ລວມທັງໝົດ</span>
            <b data-testid="grand-total">
              {formatKip(grandTotal)}
            </b>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
