import type { NextPage } from 'next'
import Head from 'next/head'
import Base from '../components/base'
import Header from '../components/header'
import styles from '../styles/Base.module.css'

const Privacy: NextPage = () => {
    return (
      <div>
        <Head>
          <title>Privacy Policy | feeeed app</title>
          <link rel="icon" href="/Icon.png" />
        </Head>

        <Base>
            <Header />
            <h1>Privacy Policy</h1>
            <h2>feeeed’s commitment to privacy</h2>
            <p>Hi there! thank you for using the feeeed app. i hope you find the app valuable in taking control of your “phone time”, information diet and your privacy.</p>
            <p>here’s some information explaining the types of data that the app collects, and what is done with it.</p>
            <p>in summary: there’s no feeeed account, and we don’t ask for your name or email. your subscriptions and reading list live on your device and in your own iCloud. we do collect usage metrics, and a few features, mostly the AI ones, send data to a server to work. those are listed below.</p>
            <h4>What stays with you</h4>
            <ul><li>Your subscriptions, folders and reading list are stored on your device and, if sync is on, in your private iCloud. We can’t see what’s in your iCloud.</li>
            <li>Your photos and your contacts’ birthdays are used on your device only.</li>
            <li>Your step count is used on your device, except in the Daily Briefing in version 34 and earlier (see below).</li>
            <li>If you add local weather, your phone sends your location straight to the US National Weather Service to get the forecast. We don’t receive it.</li></ul>
            <h4>Usage metrics</h4>
            <p>The app collects usage metrics, like how often it’s opened, which features and types of feeds are used, and which feeds are added from our catalog. They’re stored by Google Analytics, along with an ID for your device, your device type and an approximate location (like your city). They don’t include your name, email or an advertising ID. We use them to improve the app.</p>
            <p>Google Analytics keeps this for up to 14 months after you last use the app. We also keep our own copy, with no set end date.</p>
            <p>If you choose to recommend your favorite feeds to us, the feeds you pick are sent the same way, and we may recommend them to other people.</p>
            <h4>AI features</h4>
            <p>Some features use AI. When you use one, the app sends what it needs:</p>
            <ul><li><b>Summaries:</b> the article’s text. On devices that support Apple’s on-device AI, this happens on your device instead.</li>
            <li><b>Daily Briefing:</b> headlines from your feeds with the names of the feeds, titles from your reading list and, if you’ve added them, your local forecast. Version 34 and earlier also include yesterday’s step count, if you’ve added it.</li>
            <li><b>Suggestions:</b> the interests you type in.</li>
            <li><b>Chatbot and flashcards:</b> what you type, the cards already in a pack, and the names of feeds or folders you ask for recommendations about.</li></ul>
            <p>These go through our server to Anthropic or, as a backup, OpenRouter and OpenAI. In version 34 and earlier, the chatbot and flashcards go straight to Google instead, which may use what you type to improve its products. We don’t attach your name or a device ID, and our server doesn’t save the text. These companies may keep it for a limited time under their own policies; Anthropic deletes it within 30 days in most cases.</p>
            <p>To manage costs and prevent abuse, our server keeps a record of each AI request: the time, the feature, its size, and a scrambled form of your IP address.</p>
            <p>You can switch the Daily Briefing to on-device AI in Settings &gt; On-Device AI, on devices that support it. The other AI features only run when you open or use them, so if you don’t want this, skip them.</p>
            <h4>Sharing a list of feeds</h4>
            <p>If you create a share link, the feeds you picked, a recent story from each, and any title or description you add are stored on our server. Anyone with the link can see them. Email me to have one deleted.</p>
            <h4>Other sites and services</h4>
            <p>To show your feeds, the app connects directly from your phone to the sites you follow, and sends your searches to the services you search, like YouTube, Bluesky or Feedly. As with any browser, they can see your IP address, and their own privacy policies apply.</p>
            <h4>Talking to us</h4>
            <p>If you communicate with us directly, we will keep that information and may use it to improve the app.</p>
            <h4>Deleting your data</h4>
            <p>Deleting the app removes what’s on your device. You can remove its iCloud data in your iPhone’s iCloud settings. For anything else, email me. Since we don’t know who you are, i may need your help finding it.</p>
            <h4>Age limits</h4>
            <p>We don’t knowingly collect or solicit information from anyone under the age of 18. If you are under the age of 18, please do not use the service or send us any personal information.</p>
            <h4 id="youtube">Use of YouTube integration</h4>
            <p>feeeed includes an optional YouTube integration. This integration allows you to search and subscribe to YouTube channels within the app.</p>
            <p>Users of the YouTube integration are subject to the <a href='https://policies.google.com/privacy'>Google Privacy Policy</a>.</p>
            <p>When you tap ‘Search YouTube channels’ within the app, your search query is transmitted to YouTube and the results are displayed within the app. Your subscriptions are stored on your device and in your iCloud. YouTube channels are included if you recommend or share them, or use the Daily Briefing, as described above.</p>
            <h4>Updating this policy</h4>
            <p>We reserve the right to update this policy. If we do so, we will make an effort to notify you of these changes, but it’s your responsibility to read and understand it. If you continue to use the product, we’ll assume you agree with the updated policy.</p>
            <h4>Contact</h4>
            <p>You can contact me for more information at <a href='mailto:nateparro2t@gmail.com'>nateparro2t@gmail.com</a></p>
        </Base>
    </div>
    )
}

export default Privacy;
