import InvitationDesign from './InvitationDesign'
import Template01 from '../templates/Template01'
import Template02 from '../templates/Template02'
import Template03 from '../templates/Template03'
import Template04 from '../templates/Template04'
import Template05 from '../templates/Template05'
import Template06 from '../templates/Template06'
import Template07 from '../templates/Template07'
import Template08 from '../templates/Template08'
import Template09 from '../templates/Template09'
import Template10 from '../templates/Template10'
import Template11 from '../templates/Template11'
import Template12 from '../templates/Template12'
import Template13 from '../templates/Template13'
import Template14 from '../templates/Template14'
import Template15 from '../templates/Template15'
import Template16 from '../templates/Template16'
import Template17 from '../templates/Template17'
import Template18 from '../templates/Template18'
import Template19 from '../templates/Template19'
import Template20 from '../templates/Template20'
const components = [Template01,Template02,Template03,Template04,Template05,Template06,Template07,Template08,Template09,Template10,Template11,Template12,Template13,Template14,Template15,Template16,Template17,Template18,Template19,Template20]
export default function InvitationRenderer({ id, ...props }) {
  const Component = components[Number(id)-1] 
  return Component ? <Component {...props} /> : <InvitationDesign templateId={Number(id)} {...props} />
}
