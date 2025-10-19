const { test, expect } = require('@playwright/test');

test('Create a booking', async ({ request }) => {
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

  // Create booking
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData
  });

  // Check response
  expect(response.status()).toBe(200);
  
  const responseBody = await response.json();
  expect(responseBody.bookingid).toBeDefined();
  console.log('Booking ID:', responseBody.bookingid);
});