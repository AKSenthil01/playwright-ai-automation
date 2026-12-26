
import { test, expect } from '@playwright/test';

test.describe('Account CRUD Tests', () => {

  test.describe.configure({ retries: 0 });

  test(
    'Create, retrieve, update and delete user account',
    async ({ request }, testInfo) => {

      console.log('Current retry number:', testInfo.retry);

      const email = `qa${Date.now()}@example.com`;
      const password = 'Test@12345';

      let accountCreated = false;
      let testFailed = false;

      try {

        // 1. POST - Create account
        const response = await request.post('/api/createAccount', {
          multipart: {
            name: 'QA Automation',
            email,
            password,
            title: 'Mr',
            birth_date: '15',
            birth_month: '06',
            birth_year: '1990',
            firstname: 'QA',
            lastname: 'Automation',
            company: 'Test Company',
            address1: '123 Test Street',
            address2: 'Test Area',
            country: 'India',
            zipcode: '411001',
            state: 'Maharashtra',
            city: 'Pune',
            mobile_number: '9876543210'
          }
        });

        console.log('POST HTTP Status:', response.status());

        const responseText = await response.text();
        console.log('POST Raw Response:', responseText);

        let responseData;

        try {
          responseData = JSON.parse(responseText);
        } catch {
          throw new Error(
            `POST returned non-JSON response. HTTP Status: ${response.status()}`
          );
        }

        console.log('POST Response:', responseData);

        expect(responseData.responseCode).toBe(201);
        expect(responseData.message).toBe('User created!');

        // Mark account as created
        accountCreated = true;

        // 2. GET - Retrieve account
        const getResponse = await request.get(
          '/api/getUserDetailByEmail',
          {
            params: { email }
          }
        );

        const getData = await getResponse.json();

        console.log('GET Response:', getData);

        expect(getResponse.status()).toBe(200);
        expect(getData.responseCode).toBe(200);
        expect(getData.user.name).toBe('QA Automation');
        expect(getData.user.email).toBe(email);

        // 3. PUT - Update account
        const updateResponse = await request.put(
          '/api/updateAccount',
          {
            multipart: {
              name: 'QA Automation',
              email,
              password,
              title: 'Mr',
              birth_date: '15',
              birth_month: '06',
              birth_year: '1990',
              firstname: 'QA',
              lastname: 'Automation',
              company: 'Playwright Automation',
              address1: '123 Test Street',
              address2: 'Test Area',
              country: 'India',
              zipcode: '411001',
              state: 'Maharashtra',
              city: 'Pune',
              mobile_number: '9876543210'
            }
          }
        );

        const updateData = await updateResponse.json();

        console.log('PUT Response:', updateData);

        expect(updateData.responseCode).toBe(200);
        expect(updateData.message).toBe('User updated!');

        // 4. GET - Verify updated account
        const verifyResponse = await request.get(
          '/api/getUserDetailByEmail',
          {
            params: { email }
          }
        );

        const verifyData = await verifyResponse.json();

        console.log('Updated Account:', verifyData);

        expect(verifyData.responseCode).toBe(200);
        expect(verifyData.user.company).toBe('Playwright Automation');

        // 5. DELETE - Delete account
        const deleteResponse = await request.delete(
          '/api/deleteAccount',
          {
            multipart: {
              email,
              password
            }
          }
        );

        const deleteData = await deleteResponse.json();

        console.log('DELETE Response:', deleteData);

        expect(deleteData.responseCode).toBe(200);
        expect(deleteData.message).toBe('Account deleted!');

        // Mark account as deleted
        accountCreated = false;

        // 6. GET - Verify deletion
        const finalResponse = await request.get(
          '/api/getUserDetailByEmail',
          {
            params: { email }
          }
        );

        const finalData = await finalResponse.json();

        console.log('Final GET Response:', finalData);

        expect(finalData.responseCode).toBe(404);
        expect(finalData.message).toBe(
          'Account not found with this email, try another email!'
        );

      } catch (error) {

        testFailed = true;

        // Preserve the original test error
        throw error;

      } finally {

        // Cleanup - Execute even if an earlier operation fails
        if (accountCreated) {

          console.log('\nExecuting cleanup...');

          try {

            const cleanupResponse = await request.delete(
              '/api/deleteAccount',
              {
                multipart: {
                  email,
                  password
                }
              }
            );

            const cleanupData = await cleanupResponse.json();

            if (cleanupData.responseCode === 200) {

              accountCreated = false;
              console.log('Cleanup successful. Test account deleted.');

            } else {

              throw new Error(
                `Cleanup failed: ${JSON.stringify(cleanupData)}`
              );

            }

          } catch (cleanupError) {

            console.error('Account cleanup failed:', cleanupError);

            // Preserve original test failure.
            // If the main test passed, report cleanup failure.
            if (!testFailed) {
              throw cleanupError;
            }

          }
        }
      }
    }
  );
});
