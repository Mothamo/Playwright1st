const { test, expect } = require('@playwright/test');

test('Simple API test', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking');
  expect(response.status()).toBe(200);
  console.log('✅ API is working!');
});

test('Create booking', async ({ request }) => {
  const bookingData = {
    firstname: "John",
    lastname: "Doe",
    totalprice: 100,
    depositpaid: true,
    bookingdates: {
      checkin: "2024-01-01",
      checkout: "2024-01-02"
    },
    additionalneeds: "Breakfast"
  };

  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData
  });

  expect(response.status()).toBe(200);
  const result = await response.json();
  console.log('Booking ID:', result.bookingid);
});