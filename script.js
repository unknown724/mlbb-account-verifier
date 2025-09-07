document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('ign-form');
    const submitButton = document.getElementById('submit-button');
    const resultContainer = document.getElementById('result-container');
    const loader = document.getElementById('loader');
    const resultMessage = document.getElementById('result-message');
    const userIdInput = document.getElementById('userId');
    const zoneIdInput = document.getElementById('zoneId');

    // --- MOCK DATABASE ---
    // This simulates a server-side database of players.
    // In a real application, this data would be fetched from a live server.
    const mockPlayerDatabase = {
        "12345678": { "2001": "ShadowSlayer", "2019": "MysticBlade" },
        "87654321": { "3015": "AetherFang" },
        "11223344": { "4004": "GusionGod123" },
        "99887766": { "5050": "LunoxMainPH" },
        "24681357": { "2109": "MLBBProGamer" },
    };
    
    // This function simulates an API call to a server to check the IGN.
    async function checkIGN(userId, zoneId) {
        // Simulate network delay for realism
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (mockPlayerDatabase[userId] && mockPlayerDatabase[userId][zoneId]) {
            return { success: true, ign: mockPlayerDatabase[userId][zoneId] };
        } else {
            // Provide a specific error message if the combination is wrong
            return { success: false, message: "User ID and Zone ID combination not found. Please check your input." };
        }
    }
    
    // --- UI UPDATE FUNCTIONS ---
    function showLoader() {
        resultContainer.classList.remove('hidden');
        loader.classList.remove('hidden');
        resultMessage.innerHTML = ''; // Clear previous results
        submitButton.disabled = true;
        submitButton.classList.add('opacity-50', 'cursor-not-allowed');
    }

    function hideLoader() {
        loader.classList.add('hidden');
        submitButton.disabled = false;
        submitButton.classList.remove('opacity-50', 'cursor-not-allowed');
    }

    function displaySuccess(ign) {
        resultMessage.innerHTML = `
            <div class="result-card bg-green-900/50 border border-green-700 rounded-xl p-4 text-center">
                <p class="text-sm text-green-300 mb-1">Account Found</p>
                <p class="text-xl font-bold text-white flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-400"><path d="M20 6 9 17l-5-5"></path></svg>
                    <span>${ign}</span>
                </p>
            </div>
        `;
        // Trigger animation
        setTimeout(() => document.querySelector('.result-card')?.classList.add('visible'), 10);
    }

    function displayError(message) {
         resultMessage.innerHTML = `
            <div class="result-card bg-red-900/50 border border-red-700 rounded-xl p-4 text-center">
                 <p class="text-sm text-red-300 mb-1">Verification Failed</p>
                 <p class="text-white flex items-center justify-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-red-400"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    <span>${message}</span>
                </p>
            </div>
        `;
         // Trigger animation
        setTimeout(() => document.querySelector('.result-card')?.classList.add('visible'), 10);
    }


    // --- FORM SUBMISSION HANDLER ---
    form.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

        const userId = userIdInput.value.trim();
        const zoneId = zoneIdInput.value.trim().replace(/[()]/g, ''); // Remove parentheses

        // Client-side validation
        if (!userId || !zoneId) {
            displayError("Please fill in both User ID and Zone ID.");
            resultContainer.classList.remove('hidden');
            return;
        }
        if (!/^\d+$/.test(userId) || !/^\d+$/.test(zoneId)) {
            displayError("IDs must contain only numbers.");
            resultContainer.classList.remove('hidden');
            return;
        }

        showLoader();

        try {
            const result = await checkIGN(userId, zoneId);
            hideLoader();
            if (result.success) {
                displaySuccess(result.ign);
            } else {
                displayError(result.message);
            }
        } catch (error) {
            hideLoader();
            displayError("An unexpected error occurred. Please try again later.");
            console.error("API call failed:", error);
        }
    });
});
