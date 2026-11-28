import { useState } from 'react';
import { useTheme } from './materi-14/6-useContext';

import {
  GreetingWithClass,
  GreetingWithFunction,
} from './materi-12/1-component';
import { UserProfile, Biodata } from './materi-12/2-props';
import CustomButton from './materi-12/3-rest-param-props/1-CustomButtonProps';
import Card from './materi-12/4-classname-and-style/1-Card';
import Counter from './materi-12/5-state/1-Counter';
import Timer from './materi-12/6-component-lifecycle/1-Timer';

import {
  Notification,
  UserGreetings,
  Score,
  PengecekanUmur,
} from './materi-13/1-conditional-rendering';
import { CounterBatching } from './materi-13/2-batching';
import { ChatWindow, CounterRef, TimerRef } from './materi-13/3-useRef';
import { FactorialExample } from './materi-13/4-useMemo';
import { TodoList } from './materi-13/5-useCallback';

import { UserList } from './materi-14/1-FetcingData';
import { ContactBook } from './materi-14/2-Map';
import { CounterExampleHook } from './materi-14/3-CustomHook';
import { CorrectFormHandling } from './materi-14/4-Form';
import { CounterReducer } from './materi-14/5-useReducer';
import { ThemePreview } from './materi-14/6-useContext';

function App() {
  const [hide, setHide] = useState(false);
  const { toggleTheme, theme } = useTheme();

  const isDark = theme === 'dark';
  return (
    <div style={{ height: '500dvh' }} className={`${isDark ? '' : 'light'}`}>
      <h1>Materi 12</h1>
      {/* Materi 1 - Component */}
      <GreetingWithClass name="Ucup" />
      <GreetingWithFunction name="Joko" />
      {/* Materi 2 - Props */}
      <UserProfile nama="ucup" umur={25} alamat="Jl Untung Jawa" />
      <UserProfile nama="Imam" umur={25} alamat="Jl Jawa" />
      <Biodata nama="renday" umur={245} alamat={'Jl Gatot Subroto'} />
      {/* Materi 3 - Rest Param Props */}
      <CustomButton variant={'blue'} size={'30px'} test="test" test2="test">
        Klik
      </CustomButton>
      {/* Materi 4 - ClassName and Style */}
      <Card
        title="Sepatu Air Jordan 2"
        description={
          'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur atque in architecto nostrum, dolore provident nisi, blanditiis voluptatibus maxime saepe vero unde ad. Amet sapiente eaque est dolore mollitia sit.'
        }
      />
      <Card
        title="Sepatu Jordan Retro"
        description={
          'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur atque in architecto nostrum, dolore provident nisi, blanditiis voluptatibus maxime saepe vero unde ad. Amet sapiente eaque est dolore mollitia sit.'
        }
      />
      {/* Materi 5 - State */}
      <Counter />
      {/* Materi 6 - Component Lifecycle */}
      <button onClick={() => setHide((hide) => !hide)}>Hide Timer</button>
      {hide && <Timer />}
      <p>
        ============================================================================
      </p>
      <h1>Materi 13</h1>
      {/* Materi 1 - Conditional Rendering */}
      {hide && <Notification errorMsg={''} />}
      <button onClick={() => setHide((hide) => !hide)}>Lihat Notif</button>

      <UserGreetings name={'Ucup'} />
      <Score score={0} />
      <PengecekanUmur age={20} />

      {/* Materi 2 - Batching */}
      <CounterBatching />

      {/* Materi 3 - useRef */}
      <TimerRef />
      <CounterRef />
      <ChatWindow />

      {/* Materi 4 - useMemo */}
      <FactorialExample />
      <p>
        ============================================================================
      </p>
      {/* Materi 5 - useCallback */}
      <TodoList />

      <p>
        ============================================================================
      </p>
      <h1>Materi 14</h1>
      {/* Materi 1 - Fetching Data */}
      <UserList />

      {/* Materi 2 - Map */}
      <ContactBook />

      {/* Materi 3 - Custom Hook */}
      <CounterExampleHook />

      {/* Materi 4 - Form */}
      <CorrectFormHandling />

      {/* Materi 5 - useReducer */}
      <CounterReducer />

      {/* Materi 6 - useContext */}
      <ThemePreview />
      <button onClick={toggleTheme}>Ganti Tema</button>
    </div>
  );
}

export default App;
