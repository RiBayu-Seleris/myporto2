import { ResumeDocument } from '@/components/resume/ResumeDocument'
import { ResumeActions } from '@/components/resume/ResumeActions'

export default function ResumePage() {
  return (
    <div className="container-x pt-28 pb-20 print:p-0">
      <div className="mx-auto mb-8 max-w-3xl">
        <ResumeActions />
      </div>
      <ResumeDocument />
    </div>
  )
}
