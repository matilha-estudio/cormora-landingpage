import styled from 'styled-components'
import media from 'styled-media-query'

export const Header = styled.header`
  margin: var(--spacing-8) 0 var(--spacing-20);
  padding: var(--spacing-4);
  position: relative;
  z-index: 10;

  h2 {
    color: var(--colors-purple-300);
    font-size: var(--font-size-heading-5);
  }

  p {
    color: var(--colors-grey-600);
    margin-top: var(--spacing-4);
    margin-bottom: var(--spacing-12);
    font-size: var(--font-size-md);
    width: 70%;
  }

  ${media.greaterThan('medium')`
    text-align: center;
    margin: var(--spacing-36) 0 var(--spacing-48);

    h2 {
      font-size: var(--font-size-heading-3);
      line-height: var(--line-height-2xl);
    }

    p {
      font-size: var(--font-size-heading-5);
      line-height: var(--line-height-xxl);
      margin-top: var(--spacing-10);
      margin-bottom: var(--spacing-12);
      width: 100%;
    }
  `}
`

export const PlanCard = styled.div`
  padding: 32px 24px;
  border: 1px solid #dfe1ed;
  border-radius: 10px;
  width: 100%;
  max-width: 568px;
  margin: 0 auto;
  text-align: left;
  background: var(--colors-white);

  ${media.greaterThan('medium')`
    padding: 88px 48px;
    width: 568px;
    height: 778px;
  `}
`

export const PlanHeader = styled.div`
  margin-bottom: 15px;
`

export const PlanTitle = styled.h3`
  font-size: 24px;
  font-weight: 700;
  color: #170c2e;
  margin-bottom: 15px;

  ${media.greaterThan('medium')`
    font-size: 32px;
  `}
`

export const PlanPrice = styled.span`
  font-size: 48px;
  font-weight: 700;
  line-height: 56px;
  color: #864df7;
  margin-bottom: 15px;
  display: block;

  ${media.greaterThan('medium')`
    font-size: 64px;
    line-height: 72px;
  `}
`

export const PlanFeatures = styled.div`
  margin-bottom: 15px;
`

export const FeatureItem = styled.div`
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  color: #170c2e;
  margin-bottom: 15px;

  ${media.greaterThan('medium')`
    font-size: 24px;
    line-height: 32px;
  `}
`

export const PlanActions = styled.div`
  margin: 15px 0 15px 0;
  text-align: left;
`

export const SubscribeButton = styled.button<{ comingSoon?: boolean }>`
  /* TEMPORARY: Coming soon styles - remove when re-enabling */
  color: ${({ comingSoon }) => (comingSoon ? '#9095ab' : 'white')};
  /* ORIGINAL: color: white; */
  font-weight: 600;
  /* TEMPORARY: Coming soon styles */
  background: ${({ comingSoon }) => (comingSoon ? '#dfe1ed' : '#fc8b66')};
  /* ORIGINAL: background: #fc8b66; */
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  padding: 12px 20px;
  height: 48px;
  transition: 0.3s;
  margin-bottom: 10px;
  border: none;
  /* TEMPORARY: Coming soon styles */
  cursor: ${({ comingSoon }) => (comingSoon ? 'not-allowed' : 'pointer')};
  /* ORIGINAL: cursor: pointer; */
  width: 100%;
  position: relative;
  /* TEMPORARY: Coming soon styles */
  opacity: ${({ comingSoon }) => (comingSoon ? 0.7 : 1)};
  pointer-events: ${({ comingSoon }) => (comingSoon ? 'none' : 'auto')};

  &:hover {
    /* TEMPORARY: Coming soon styles */
    background: ${({ comingSoon }) => (comingSoon ? '#dfe1ed' : '#e76f51')};
    /* ORIGINAL: background: #e76f51; */
    transition: 0.3s;
  }

  /* TEMPORARY: Coming soon styles */
  &:disabled {
    pointer-events: none;
    cursor: not-allowed;
  }

  .icon-forward-arrow:before {
    color: #e9c46a;
    font-size: 16px;
    /* TEMPORARY: Hide icon when comingSoon */
    display: ${({ comingSoon }) => (comingSoon ? 'none' : 'block')};
    /* ORIGINAL: display: block; */
  }

  ${media.greaterThan('medium')`
    font-size: 16px;
    padding: 16px 24px;
    height: 56px;
    width: auto;

    .icon-forward-arrow:before {
      font-size: 18px;
    }
  `}
`

/* TEMPORARY: Coming soon badge - remove when re-enabling buttons */
export const ComingSoonBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background: #864df7;
  color: white;
  font-size: 10px;
  font-weight: 800;
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(134, 77, 247, 0.3);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 1;
`

export const FreeLabel = styled.span`
  font-family: Raleway;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  letter-spacing: 0em;
  text-align: left;
  color: #864df7;
  display: block;

  ${media.greaterThan('medium')`
    font-size: 18px;
    line-height: 32px;
  `}
`

export const PlanBenefits = styled.div`
  margin-top: 15px;
`

export const BenefitItem = styled.div`
  color: #170c2e;
  font-family: Raleway;
  font-size: 16px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0em;
  text-align: left;
  margin-bottom: 10px;
  display: flex;
  align-items: flex-start;

  ${media.greaterThan('medium')`
    font-size: 20px;
    line-height: 32px;
    align-items: center;
  `}
`

export const CheckIcon = styled.i`
  background: #864df7;
  border-radius: 50px;
  color: #fff;
  margin-right: 10px;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  ${media.greaterThan('medium')`
    font-size: 20px;
    width: 20px;
    height: 20px;
    line-height: 32px;
    align-items: center;
  `}
`

export const BenefitText = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  max-width: 450px;
  color: #170c2e;
  font-family: Raleway;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  word-wrap: break-word;
  overflow-wrap: break-word;

  ${media.greaterThan('medium')`
    font-size: 20px;
    line-height: 32px;
    align-items: center;
  `}
`

export const InfoTip = styled.img`
  margin-left: 12px;
  line-height: none;
  width: 16px;
  height: 28px;
  flex-shrink: 0;
  position: relative;
  cursor: pointer;

  ${media.greaterThan('medium')`
    width: 18px;
    height: 32px;
    cursor: help;
  `}
`

export const CustomTooltip = styled.div<{ isActive: boolean }>`
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  background: #000000;
  color: white;
  padding: 8px 12px;
  font-size: 12px;
  font-family: Raleway;
  font-weight: 400;
  line-height: 16px;
  z-index: 1000;
  margin-bottom: 8px;
  max-width: 200px;
  word-wrap: break-word;
  overflow-wrap: break-word;
  display: ${({ isActive }) => (isActive ? 'block' : 'none')};

  &::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: #000000;
    margin-top: 2px;
  }

  ${media.lessThan('medium')`
    max-width: 250px;
    min-width: 250px;
    width: 250px;
    font-size: 11px;
    line-height: 14px;
    padding: 6px 10px;
    right: 0;
    left: auto;
    transform: none;
    margin-right: 10px;
    white-space: normal;
    word-break: break-word;
    
    &::after {
      display: none;
    }
  `}

  ${media.greaterThan('medium')`
    display: none;
  `}
`

export const WhiteSection = styled.section`
  background: #ffffff;
  padding: var(--spacing-12) var(--spacing-4);
  width: 100%;

  ${media.greaterThan('medium')`
    padding: var(--spacing-20) 0;
  `}
`
