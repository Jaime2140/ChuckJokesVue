const { createApp } = Vue
const app = createApp({
    data() {
        return {
            chuck: [
                {
                    "icon_url": "https://images02.military.com/sites/default/files/2021-04/chucknorris.jpeg",
                    "value": "Chuck Norris can skydive into outer space."
                },
                {
                    "icon_url": "https://images02.military.com/sites/default/files/2021-04/chucknorris.jpeg",
                    "value": "The chief export of Chuck Norris is pain."
                },
                {
                    "icon_url": "https://images02.military.com/sites/default/files/2021-04/chucknorris.jpeg",
                    "value": "Chuck Norris doesn't read books. He stares them down until he gets the information he wants."
                },
                {
                    "icon_url": "https://images02.military.com/sites/default/files/2021-04/chucknorris.jpeg",
                    "value": "Time waits for no man. Unless that man is Chuck Norris."
                },
                {
                    "icon_url": "https://images02.military.com/sites/default/files/2021-04/chucknorris.jpeg",
                    "value": "If you spell Chuck Norris in Scrabble, you win. Forever."
                }
            ]
        }
    }
})
app.component('chuck-card', {
    props: ['icon_url', 'value'],
    template: `
        <div class="card h-100 shadow-sm">
            <img :src="icon_url" class="card-img-top p-4" alt="Chuck Norris">
            <div class="card-body bg-light">
                <p class="card-text text-center fw-medium">{{ value }}</p>
            </div>
        </div>
    `
})
app.mount('#app')