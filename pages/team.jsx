import { OfficerBio, OfficerCoffeeOrder, OfficerSong } from "@/components/";
import {
  OfficerFunFact,
  OfficerMajor,
  OfficerWorkingOn,
  CenteredLayout,
  IconTitle,
  IconTitleIcon,
  SecondaryLogo,
  PageIntro,
} from "@/components";

export default function Team() {
  return (
    <div>
      <CenteredLayout>
        <IconTitle>
          <IconTitleIcon>
            <SecondaryLogo logo="rainbow-heart" />
          </IconTitleIcon>
          <div>
            <h1>Meet Our Team</h1>
          </div>
        </IconTitle>
        <PageIntro>
          <p>
            Meet the team that runs OUTspoken! Below you'll find our contacts and office hours, as well as some fun facts about who we are!
          </p>
        </PageIntro>
      </CenteredLayout>
      <CenteredLayout color="foam">
        <OfficerBio
          img="../ https://cglink.me/2d1/f1d3c85b516fbbce2d9586a23eb3c90f44876b2ce60fed385cd95a9c02b590c7a/https://cglink.me/2d1/d55bb2b78a2c81e891578ace157f5df6d46a4ab252fb57f09713a846673c89bac"
          name="Emily Lu"
          position="President"
          pronouns="She/Her"
          flags="intersexinclusive"
          email="el2902@rit.edu"
          officeHours="Friday 10am-2pm"
          // officeHoursUrl="https://rit.zoom.us/j/95076270332"
        >
          <OfficerMajor>2nd Year - Graphic Design BFA</OfficerMajor>
          <OfficerFunFact>My favorite movie is The Half of It!</OfficerFunFact>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
        <OfficerBio
          image="../ Website 2026-2027/Caloh_Ananda_Headshot.jpg"
          name="Ananda Caloh"
          position="Vice President"
          pronouns="He/They"
          flags="trans nb pan"
          email="ac1822@rit.edu"
          officeHours="Wed: 3-5pm, Thurs: 12-2pm"
        >
          <OfficerMajor>3rd Year - Electrical Engineering BS</OfficerMajor>
          <OfficerFunFact>My current hobby! 
            Crochet and Lobotomy Corporation</OfficerFunFact>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
        <OfficerBio
          image="../ Website 2026-2027/Martin_Natalie_Headshot.jpg"
          name="Natalie Martin"
          position="Director of Finance"
          pronouns="Any/All"
          flags="ace aromantic intersexinclusive"
          email="nem7527@rit.edu"
          officeHours="Tue: 11-12pm, 5-7PM Thurs: 11-12PM"
        >
          <OfficerMajor>4th Year - Medical Illustration</OfficerMajor>
          <OfficerFunFact>If I was a dessert I would be an olive oil cake! </OfficerFunFact>
          {/* <OfficerWorkingOn></OfficerWorkingOn> */}
        </OfficerBio>
        <OfficerBio
          image="../ Website 2026-2027/Santiago_Anais_Headshot.jpg"
          name="Anais Santiago"
          position="Director of Marketing"
          pronouns="She/He/They"
          flags="nb lesbian intersexinclusive"
          email="ars8533@rit.edu"
          officeHours="Tues: 2-4PM"
        >
          <OfficerMajor>4th Year - Graphic Design BFA</OfficerMajor>
          <OfficerCoffeeOrder>I loveee a pizookie!</OfficerCoffeeOrder>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
       <OfficerBio
          image="../ Website 2026-2027/Schewe_Harvest_Headshot.jpg"
          name="Harvest Schewe"
          position="Director of Internal Affairs"
          pronouns="They/She"
          flags="bi unlabled intersexinclusive"
          email="bjh3059@rit.edu"
          officeHours="Wed: 5-7pm"
        >
          <OfficerMajor>4th Year - Medical Illustration BFA</OfficerMajor>
          <OfficerCoffeeOrder>My go-to coffee order!
            Iced chai with oat milk</OfficerCoffeeOrder>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
       <OfficerBio
          image="../ Website 2026-2027/Farquharson_Jada_Headshot.jpg"
          name="Jada Farquharson"
          position="Director of Programming"
          pronouns="She/Her"
          flags="lesbian intersexinclusive"
          email="jef5186@rit.edu"
          officeHours="Thurs: 4-6PM"
        >
          <OfficerMajor>4th year - Psychology</OfficerMajor>
          <OfficerFunFact>I love reading, painting, ceramics, and 
            collecting smiskis!</OfficerFunFact>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
        <OfficerBio
          image="../ Website 2026-2027/Verive-Cain_Josie_Headshot.jpg"
          name="Josie Verive-Cain"
          position="Director of Programming"
          pronouns="Any/All"
          flags="intersexinclusive"
          email="jmv2690@rit.edu"
          officeHours="Mon: 1-2PM, Wed: 1-2PM"
        >
          <OfficerMajor>3rd year - Game Design & Development</OfficerMajor>
          <OfficerFunFact>My fav color is pastel pink!</OfficerFunFact>
          {/* <OfficerWorkingOn>I'm excited to work on ...</OfficerWorkingOn> */}
        </OfficerBio>
      </CenteredLayout>
    </div>
  );
}
