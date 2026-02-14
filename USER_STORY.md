# SPOC – User Story

## Soil Property and Object Classification

---

## Epic

**As a** Mars rover scientist  
**I want** AI to classify soil properties and surface objects  
**So that** we can prioritize sampling and understand terrain composition.

---

## User Stories

### US-1: Soil Classification

**As a** geologist  
**I want** soil types classified (regolith, sand, dust, rock fragments)  
**So that** we know what we're sampling.

**Acceptance Criteria:**
- [ ] Classes: regolith, sand, dust, cemented, rocky
- [ ] Confidence per class
- [ ] Real-time from camera/spectrometer

### US-2: Object Classification

**As a** mission scientist  
**I want** objects classified (rock, pebble, outcrop, crater)  
**So that** we can target interesting features.

**Acceptance Criteria:**
- [ ] Object types with bounding/region
- [ ] Priority for science (high-value vs. skip)

### US-3: Dashboard

**As a** operator  
**I want** a dashboard showing classifications and confidence  
**So that** I can validate AI decisions.
