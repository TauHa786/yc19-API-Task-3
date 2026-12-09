
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api";

async function loadLibraryData() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const books = data.books;
        const members = data.members;
        const loans = data.loans;

        // TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books
        const bookDetails = [];

        books.forEach(book => {
            bookDetails.push({
                title: book.title,
                genre: book.genre
            });
        });

        console.log("Book Details:", bookDetails);


        // TODO: Use map() to build an array of member full names
        const memberNames = members.map(member =>
            `${member.firstName} ${member.lastName}`
        );

        console.log("Member Names:", memberNames);


        // TODO: Build an array of all the genres, with no duplicates
        const genres = [...new Set(books.map(book => book.genre))];

        console.log("Genres:", genres);


        // TODO: Build an array of the books that are out of stock (available is 0)
        const outOfStock = books.filter(book => book.available === 0);

        console.log("Out of Stock Books:", outOfStock);


        // TODO: Build an array of overdue loans: not yet returned and due before today
        const today = "2026-12-01";

        const overdueLoans = loans.filter(loan =>
            loan.returned === null && loan.due < today
        );

        console.log("Overdue Loans:", overdueLoans);


        // TODO: Combine the members and loans to build an array of { name, totalLoans } objects
        const memberLoanTotals = members.map(member => {
            const totalLoans = loans.filter(loan =>
                loan.memberId === member.id
            ).length;

            return {
                name: `${member.firstName} ${member.lastName}`,
                totalLoans: totalLoans
            };
        });

        console.log("Member Loan Totals:", memberLoanTotals);


        // BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web page
        const bookListHTML = `
            <ul>
                ${bookDetails.map(book => `
                    <li>${book.title} - ${book.genre}</li>
                `).join("")}
            </ul>
        `;

        document.getElementById("bookList").innerHTML = bookListHTML;

    } catch (error) {
        console.error("Error loading library data:", error);
    }
}

loadLibraryData();
