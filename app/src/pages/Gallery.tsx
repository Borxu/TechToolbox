import { useState, type ReactNode } from 'react';
import { CountBadge, StatusBadge } from '../components/Badges';
import { Button } from '../components/Button';
import { ButtonArea, WithReason } from '../components/ButtonArea';
import { DetailsCard, InfoCard, LinkCard, ListAction, Note, NotificationCard, TextSection } from '../components/Cards';
import { Checkbox } from '../components/Checkbox';
import { DropDown, TextArea } from '../components/Fields';
import { Icon } from '../components/Icon';
import { icons, type IconName } from '../components/icons';
import { ItemCard } from '../components/ItemCard';
import { ItemPhoto } from '../components/ItemPhoto';
import { PopUp } from '../components/PopUp';
import { SearchAndFilter } from '../components/SearchAndFilter';
import { TabBar, type Tab } from '../components/TabBar';
import { TopBar } from '../components/TopBar';

const nothing = () => {};

function Group({ title, children, flush }: { title: string; children: ReactNode; flush?: boolean }) {
  return (
    <section className="w-[390px] overflow-hidden rounded-150 border border-border-default bg-background">
      <h2 className="type-label-medium border-b border-border-default px-200 py-100 text-text-subtle">{title}</h2>
      <div className={`flex flex-col ${flush ? '' : 'gap-150 p-200'}`}>{children}</div>
    </section>
  );
}

/** Every component on one page, to compare with the Design system page in Figma. Not part of the app. */
export function Gallery() {
  const [tab, setTab] = useState<Tab>('home');
  const [search, setSearch] = useState('');
  const [filtersOn, setFiltersOn] = useState(false);
  const [checked, setChecked] = useState(true);
  const [problem, setProblem] = useState<string>();
  const [text, setText] = useState('');
  const [popUp, setPopUp] = useState(false);

  return (
    <main className="min-h-screen bg-background-disabled p-300">
      <h1 className="type-heading-large pb-300">TechToolbox components</h1>
      <div className="columns-[390px] gap-300 *:mb-300 *:break-inside-avoid">
        <Group title="Top bar" flush>
          <TopBar title="TechToolbox" />
          <div className="h-[8px]" />
          <TopBar title="Equipment" onNotifications={nothing} onProfile={nothing} unread={2} />
          <div className="h-[8px]" />
          <TopBar title="Item details" onBack={nothing} onNotifications={nothing} onProfile={nothing} />
        </Group>

        <Group title="Search and filter" flush>
          <SearchAndFilter
            search={search}
            onSearch={setSearch}
            filtersOn={filtersOn}
            onFilter={() => setFiltersOn(!filtersOn)}
          />
        </Group>

        <Group title="Tab bar" flush>
          <TabBar selected={tab} onSelect={setTab} counts={{ ready: 1, active: 1 }} />
        </Group>

        <Group title="Buttons">
          <Button>Request item</Button>
          <Button variant="secondary">Cancel request</Button>
          <Button variant="secondary" icon="camera">
            Add photos
          </Button>
          <Button disabled>Extend loan</Button>
        </Group>

        <Group title="Badges">
          <div className="flex flex-wrap gap-75">
            <StatusBadge label="Available" tone="success" />
            <StatusBadge label="On loan" tone="neutral" />
            <StatusBadge label="You're 2nd in queue" tone="neutral" />
            <StatusBadge label="Overdue" tone="danger" />
          </div>
          <div className="flex gap-75">
            <CountBadge count={1} on="white" />
            <CountBadge count={12} on="white" />
          </div>
        </Group>

        <Group title="Item cards">
          <ItemCard
            name="Canon C100"
            detail="Cameras"
            badge={{ label: 'Available', tone: 'success' }}
            onSelect={nothing}
          />
          <ItemCard
            name="Canon C100"
            detail="Cameras"
            badge={{ label: 'On loan', tone: 'neutral' }}
            dates={{ lines: ['Due Dec 21, 2026, 2:30 pm'], timeLeft: '3 hours left', dueSoon: true }}
            onSelect={nothing}
          />
          <ItemCard
            name="Canon C100"
            detail="Cameras"
            badge={{ label: 'Overdue', tone: 'danger' }}
            dates={{ lines: ['Due Jan 18, 2027, 10:00 am'] }}
            onSelect={nothing}
          />
        </Group>

        <Group title="Item photo">
          <ItemPhoto badges={<StatusBadge label="Available" tone="success" />} />
          <ItemPhoto
            size="medium"
            badges={
              <>
                <StatusBadge label="On loan" tone="neutral" />
                <StatusBadge label="1 in queue" tone="neutral" />
              </>
            }
          />
        </Group>

        <Group title="Notes">
          <Note tone="success" title="Ready for pickup">
            Pick it up by Dec 18, 2026, 5:00 pm.
          </Note>
          <Note tone="danger" title="Your loan is overdue">
            Return it to the equipment cage.
          </Note>
          <Note tone="warning" title="Check your items first">
            Make sure you have everything on the list.
          </Note>
        </Group>

        <Group title="Cards">
          <DetailsCard
            left={{ title: 'Due', value: 'Dec 21, 2026\n2:30 pm' }}
            right={{ title: 'Time left', value: '3 hours', danger: true }}
          />
          <LinkCard title="Rules and penalties" onSelect={nothing} />
          <InfoCard icon="clock" title="Loan length">
            You can keep an item for 72 hours.
          </InfoCard>
          <TextSection title="What's included">
            {['Canon C100', 'Battery and charger', 'Carrying case', 'USB cable']}
          </TextSection>
          <TextSection title="Special notes">Bring your own memory card.</TextSection>
        </Group>

        <Group title="Notifications">
          <ListAction label="Mark all as read" disabled={false} onSelect={nothing} />
          <NotificationCard
            icon="calendar-check"
            title="Ready for pickup"
            time="Now"
            message="Canon C100 is approved and ready. Pick it up by Friday, Dec 18, 2026, 5:00 pm."
            strong="Friday, Dec 18, 2026, 5:00 pm"
            isNew
            link={{ label: 'See pickup details', onSelect: nothing }}
          />
          <NotificationCard
            icon="check-circle"
            title="Return complete"
            time="1d"
            message="Canon C100 was returned, complete and in good condition."
            isNew={false}
          />
        </Group>

        <Group title="Fields">
          <DropDown
            label="What's the problem?"
            required
            options={['Missing part', 'Damaged', 'Not working as expected', 'Other']}
            value={problem}
            onChange={setProblem}
          />
          <TextArea
            label="Describe the problem"
            required
            placeholder="Tell us what happened"
            value={text}
            onChange={setText}
          />
          <Checkbox label="I can't use this item" checked={checked} onChange={setChecked} />
          <Checkbox label="Carrying case" checked={!checked} onChange={(value) => setChecked(!value)} />
        </Group>

        <Group title="Button area" flush>
          <ButtonArea>
            <WithReason reason="You can't extend: someone is waiting for this item." onRules={nothing}>
              <Button disabled>Extend loan</Button>
            </WithReason>
            <Button variant="secondary">Report a problem</Button>
          </ButtonArea>
        </Group>

        <Group title="Pop-up">
          <Button onClick={() => setPopUp(true)}>Open the pop-up</Button>
        </Group>

        <Group title="Icons">
          <div className="flex flex-wrap gap-200">
            {(Object.keys(icons) as IconName[]).map((name) => (
              <Icon key={name} name={name} />
            ))}
          </div>
          <div className="flex flex-wrap gap-200">
            {(Object.keys(icons) as IconName[]).map((name) => (
              <Icon key={name} name={name} size="small" />
            ))}
          </div>
        </Group>
      </div>

      {popUp && (
        <PopUp title="Pickup complete" confirmed onClose={() => setPopUp(false)}>
          <p className="type-body-medium text-center text-text-subtle">
            Return it by Dec 21, 2026, 2:30 pm, to the equipment cage.
          </p>
          <Button onClick={() => setPopUp(false)}>Done</Button>
        </PopUp>
      )}
    </main>
  );
}
