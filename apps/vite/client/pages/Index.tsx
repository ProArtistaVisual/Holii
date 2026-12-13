import { Toaster } from "sonner"
import { AuraCounter } from "../components/AuraCounter"
import { AuraFarm } from "../components/AuraFarm"
import { AuraRewards } from "../components/AuraRewards"
import { BackgroundStage } from "../components/BackgroundStage"
import { BottomNav } from "../components/BottomNav"
import { Channels } from "../components/Channels"
import { CoolPeople } from "../components/CoolPeople"
import { Events } from "../components/Events"
import { Footer } from "../components/Footer"
import { Hero } from "../components/Hero"
import { Marquee } from "../components/Marquee"
import { Souvenirs } from "../components/Souvenirs"
import { VideoReel } from "../components/VideoReel"
import { useAura } from "../lib/useAura"

export default function Index() {
  const { aura, done, toggleMission, reset, streak, best, doneToday, week } = useAura()
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background" data-oid="8b1c2816d2" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <BackgroundStage />
      <div className="relative z-10" data-oid="72bb4d679d">
        <Hero aura={aura} />
        <Marquee />
        <AuraFarm aura={aura} done={done} toggleMission={toggleMission} reset={reset} streak={streak} best={best} doneToday={doneToday} week={week} />
        <AuraRewards aura={aura} />
        <CoolPeople />
        <VideoReel />
        <Channels />
        <Events />
        <Souvenirs />
        <Footer />
      </div>
      <AuraCounter aura={aura} streak={streak} doneToday={doneToday} />
      <BottomNav />
      <Toaster position="top-center" richColors />
    </main>
  )
}
