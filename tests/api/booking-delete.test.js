const { test, expect } = require('@playwright/test');

test('Delete a booking', async ({ request }) => {
  // First create a booking to delete
  const bookingData = {
    firstname: "Test",
    lastname: "User",
    totalprice: 200,
    depositpaid: true,
    bookingdates: {
      checkin: "2024-02-01",
      checkout: "2024-02-02"
    },
    additionalneeds: "Lunch"
  };

  const createResponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData
  });
  
  const createBody = await createResponse.json();
  const bookingId = createBody.bookingid;

  // Get auth token
  const authResponse = await request.post('https://restful-booker.herokuapp.com/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });
  
  const authBody = await authResponse.json();
  const token = authBody.token;

  // DELETE the booking
  const deleteResponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: {
      'Cookie': `token=${token}`
    }
  });

  expect(deleteResponse.status()).toBe(201);
  console.log('Booking deleted successfully!');
});