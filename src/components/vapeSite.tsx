import { VapeSiteClient } from '@/components/vapeSiteClient';
import type { VapeSiteProps } from '@/types/site';
import { getCurrentNewYearOfferPhase } from '@/utils/newYearOffer';

export const VapeSite = (props: VapeSiteProps) => (
	<VapeSiteClient {...props} initialOfferPhase={getCurrentNewYearOfferPhase()} />
);
