import React from 'react';

export default function Help() {
  return (
    <div className="page-container">
      <h1>Help & FAQ</h1>
      
      <div className="page-content">
        <section>
          <h2>How to Use</h2>
          
          <h3>Adding a Country</h3>
          <p>
            1. Click the "Add Country" button at the top<br />
            2. Enter the country name in the prompt<br />
            3. The country will be added to the list with an empty states section
          </p>

          <h3>Adding a State</h3>
          <p>
            1. Click "Add State" under any country<br />
            2. Enter the state/region name<br />
            3. Optionally enter cities (comma-separated)<br />
            4. The state will be added under the country
          </p>

          <h3>Adding a City</h3>
          <p>
            1. Click "Add City" button next to any state<br />
            2. Enter the city name in the prompt<br />
            3. The city will appear in the state's city list
          </p>

          <h3>Editing a Country or State</h3>
          <p>
            1. Click the "Edit" button next to the item<br />
            2. Enter the new name in the prompt<br />
            3. Confirm the change in the confirmation dialog<br />
            4. The item will update immediately
          </p>

          <h3>Deleting an Item</h3>
          <p>
            1. Click the "Delete" button next to the item<br />
            2. Confirm the deletion in the dialog<br />
            3. <strong>Important:</strong> Deleting a country or state will cascade delete all its children
          </p>
        </section>

        <section>
          <h2>Important Notes</h2>
          <ul>
            <li><strong>Cascade Deletion:</strong> Deleting a country removes all its states and cities</li>
            <li><strong>Cascade Deletion:</strong> Deleting a state removes all its cities</li>
            <li><strong>Confirmation Required:</strong> All edits and deletions require confirmation</li>
            <li><strong>No Persistence:</strong> Data is stored in memory and will reset on page reload</li>
          </ul>
        </section>

        <section>
          <h2>Frequently Asked Questions</h2>
          
          <div className="faq-item">
            <h3>Can I add new countries?</h3>
            <p>Yes! Click the "Add Country" button and enter any country name you'd like.</p>
          </div>

          <div className="faq-item">
            <h3>What happens when I delete a country?</h3>
            <p>Deleting a country will remove it along with all its states and cities. You'll need to confirm this action.</p>
          </div>

          <div className="faq-item">
            <h3>Can I edit city names?</h3>
            <p>Currently, you can only delete cities. You can re-add them with a different name by deleting and adding again.</p>
          </div>

          <div className="faq-item">
            <h3>Will my data be saved?</h3>
            <p>Data is stored in the browser's memory. It will be lost if you refresh the page. Future versions may include save functionality.</p>
          </div>

          <div className="faq-item">
            <h3>Is there a limit to how many items I can add?</h3>
            <p>No, you can add as many countries, states, and cities as your browser can handle.</p>
          </div>

          <div className="faq-item">
            <h3>Can I search for countries or cities?</h3>
            <p>Search functionality is not currently available. You can scroll through the list to find items.</p>
          </div>

          <div className="faq-item">
            <h3>How do I export my data?</h3>
            <p>Export functionality is not currently available. Data must be managed within the application.</p>
          </div>

          <div className="faq-item">
            <h3>Can I use this on mobile devices?</h3>
            <p>The application is responsive and works on tablets. Mobile support is limited due to the interface complexity.</p>
          </div>
        </section>

        <section>
          <h2>Keyboard Shortcuts</h2>
          <p>Currently, there are no keyboard shortcuts. All actions are performed via mouse clicks and button interactions.</p>
        </section>

        <section>
          <h2>Troubleshooting</h2>
          
          <h3>Data disappeared after refresh</h3>
          <p>This is normal behavior. Data is stored in memory, not in permanent storage. Consider taking screenshots before refreshing.</p>

          <h3>Button clicks not working</h3>
          <p>Make sure JavaScript is enabled in your browser. Try refreshing the page.</p>

          <h3>Performance issues with many items</h3>
          <p>If you've added many countries/states/cities, performance may slow down. Consider clearing data and starting fresh.</p>
        </section>
      </div>
    </div>
  );
}
