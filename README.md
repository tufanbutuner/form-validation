# Tufan Butuner - DWP Code Test

Thank you for taking the time to look over my test, and I look forward to the feedback!

## Assumptions

- **Data persistence**: using localStorage (client-side only)
- **Remove submission functionality**: Deletion with no confirmation
- **Validation** - implemented basic validation (see below):
  - Name: at least 2 characters and only contains letters and spaces
  - Email: must contain '@' and '.'  
  - Date of birth: cannot be in the future
  - Phone number: at least 11 digits (taking UK numbers into consideration and ignoring international codes)

### Manual Testing

All manual tests have been carried out and passed before implementing automated testing with Jest

### Form Validation Testing

- Submit empty form - all fields show required errors
- Enter invalid email (no @, no .) - shows email error
- Enter invalid name (single char, numbers) - shows name error  
- Enter invalid phone (too short, letters) - shows phone error
- Enter future date of birth - shows date error
- Enter valid data - form submits successfully and shows banner

### Functionality Testing

- Valid submission adds row to table
- Multiple submissions append correctly
- Remove button deletes correct row
- Data persists after page refresh (localStorage)
- Success banner appears after successful form submission
- Form clears after successful submission
- Error messages clear when user starts typing

### Accessibility Testing

- Tab navigation through all form fields works correctly
- Enter/Space activates buttons as expected
- Screen reader announces error messages appropriately
- Table caption provides context for screen readers
- Success banner announced to assistive technology
- All interactive elements are keyboard accessible

## Automated Testing with Playwright

I have implemented automated tests using Playwright to cover the following scenarios:

- Form rendering and field visibility
- Form validation (required fields, email format, etc.)
- Successful form submission
- Submission table updates (add/remove)
- Data persistence (localStorage)

I have attached the test file `form.spec.js` in the `tests` folder, as well as a PDF report of the test results - playwright_test_results.pdf in the root (27 passed, 0 failed).
