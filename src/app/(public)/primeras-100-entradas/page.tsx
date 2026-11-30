import type { Metadata } from "next"

import ParticlesLayer from "@/components/common/ParticlesLayer"
import DepthPage from "@/components/routes/depthPage"
import EntryCountdown from "@/components/routes/entryCountdown"

export const metadata: Metadata = {
  title: "Sé parte del Summit | TechnoCrypto Summit 2027",
  description:
    "Falta poco para conocer cómo acceder a una de las primeras 100 entradas de TechnoCrypto Summit 2027.",
}

export default function First100EntriesPage() {
  return (
    <>
      <ParticlesLayer />
      <div className="relative z-10">
        <DepthPage
          kicker="Acceso especial"
          title="Sé parte del Summit"
          lead="Hay 100 entradas gratis para las primeras 100 personas en llegar."
        >
          <EntryCountdown />
        </DepthPage>
      </div>
    </>
  )
}
