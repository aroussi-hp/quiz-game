import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';


const Diff = () => {
    const navigate=useNavigate()
  return (
    <div className='cards'>
        <h1 className='text'>select difficulty</h1>
        <div className='diff'>
            <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASMAAACtCAMAAADMM+kDAAABTVBMVEX////m5ubukTTw0UOQrlEzMzPp6ekAAADm6ezp6ezujimNrEzruI24wH/t7e3k5OT09PSVtFT5+fnx8fHujTPw1ETw0TrujCElJSWKrFIuLi4gICArKyvx0DTujSfl6+6Kq0bv0FPn39Hs04rp2rTo3sjv0F3o1MRkeTgbGxvY2Ng9PT3n4duvvXnrsX7JzqbqwJ3toFpJWCnr156Dnkp1jUIUGAvumEQwOhsrJzHLy8tYWFjp2rnt0X3u1HTu1Gns15fr2KXZyEfT1Lantk7vpjmfs1jvrzvtn1bvuD3srHTt0oFKWirqvJZidjchKBPpzLU7RyGzs7Oenp55eXl3d3dJSUlhYWHn182ttj3wx0HunTe/xpDFwUrR0a7pyKwRFAnutFqktmM1QB4pMRdMVTtoekMkHTBESzg9QDZebUCUkY6qqqqlu3m9wX6cKlGVAAAOGUlEQVR4nO2d+1vT2BaGp9CmSaspacWWS7GUcq8o2oIgFhyVw3EAlYuiw1EPonPBOf//j2fvpM1eO9k7l51Li+Z7nhkKTEt4Z61vXZKUX35JlChRokSJEiVKlChRokSJEiVKlCjRtVexODJSKpVUVZUMoUfo85GRYrHfh9Z/FUdKqpRKFVI8oe9Iamnk50RVHEFw+GzsrCT1ZyKF8XinQ5H6OUCNqEJ0oNSRfv8SEapYkgIDMiSVfshwCiGAaP1o4VQMG1AX0w8TTcVSJIAM/RBJN+LBgxQsGUnpfUH/BMv9ydI1zzm3HDPQNGe3GjszTzqdzva0oW30+MnMTmNrtmnAcn6Za5xzRac2CNOpzz6d6XyoYt3WNdyT8an+nQ+dmaezdUyK/2IF6XpSGnHgI6fqjZ3t4dtVyIUnDOv28PZOo56SHThdv5TjEsJ8nnamUeS4wrGgqlanO0+dOF0vShxCKL+ajc5w1UPw8EKqOtxpNLl5d30osQkhQLM70+J8AKfpnVkeputBiUdodmbYd35xOVWHZ2avLaUiqx1SlDqOoJAA9TBN79SZmAa9xrH6IUVubIcMqIdpu8F0cLXfGBzESDNFrs9UqxEAMlStztRZmAY14RhppshbnUhCiOh2tbPFoDSYCWefXBWlMRcxIYPSXINhTKV+A7HJHkTIhqajSzJa1WmGMQ1aKJWskxmKodgIdSnZYqkwSKFkC6I4YwhQssXS4ISSrZwps9txE9IpbZ/J1kMZkAKnWvJMad59H71TMzT6orxSsFAqDEKvVLTGkHRey4/92g9GH24N5abuy9bE73u+WfNMebZbS6fTWh8Qjf4+hFTem7cmXJ/zzdIUKc2bmFA6Pfaf+BH9+9aQrvKNlIVSX+ubZTxTnuXz6a5iZzQ81NPU+vwd+sD6aEo2r671CMUfSKP/umVCGiqvSBZX6hMhi1sjJzKDCEOK27aHoFAoWfKtL85tdevzWprS81gJjb4YooUKXN+dm0akNC8siGIOpA+3LIyGyquWXil2SPSApjyr5dNWxVn/jbpPKzdE51vc4xtd8xVrnsVt22bdt4SSJd9ihUQhUlJ3WYhirf8sQhjSy75BohE1d+15ZgTS+5gIUXWfdu69ptwXSDSi2TwHUXy2bTdsYEpn/YBEI/rIyTNd8dT/0Rd8RojS6/gh0YjuOSGKKZAcwkg3pU9xQ6IRMQsaUBz1n1X3aUj378QKaQT2RcpNF0Rx1H9O3acg3YCQChE3kz4RIUiRM+LVfRqSHBskaoyVeG0Rpahtm1/3KUgrlCdFOeDSiLg1nwqkiG37gwdCdkjxIPKSaDEE0ujvXsJoyOpJkUFSRRBFa9seDJsNKaLNJKz6rkUfKkpGbnUfQqIm3Eg6ALgwcmkdYwskH2E0ZG0mIyhusKQ5DyB2SJEx8lL3ISRqLAm/uEFEz3whis62nQc1hnLUgBs2IuDXSt0nosjqv8ugxlIzOt+m+mvevoiv3UgQea77IJD2wDmlcPttyoy89Y50IEVh2/4Mu6upl1FZEoDvq+oTRcHIPyGk8gGAJIWHCHRGvv26G0jhr229DWoMSPBsSWhdUhGYUVMIUST1X4gQFvDtQljZBjJN8u/XXYVd/20nZj0rtxp+tsFMOxdFFHr9F6j7PVGWFEq2gZrmYEYtV0jhrm39DGp2SNCSwsg2kGlNXhRpD9bcA8m1/t+GckEkUveJ1kH9DyHbwCirXHAYaQvZ7APNlZIDnGq1Ojz35LeZmYdYMzO/PZkb1u+y5T0lCCFkSS/BniR4JwkQcSdZ7U02mz10gzTGtG2EZ67zcKuu36Kt9KQ/rG897MwxbyoVrfumqOk2KCIwp3EzDekRgtR2hWS1bZRScztbTYV3UyNipTS3duZsqRfAsHsC/UzAuQ20RtwZBKMZ+4wgjbkwous/SrBOo+54S3oPVL3RodLO97xv1xTYbwdskohhc2ua1m5paa2FGL3yEUgYUMHpVnSak1xogJu8QggjqrYFsm24e9zlIcpm37Q1/CG77wapV/+rwztNz4B6mJo73XtQAtV9U7C2BbFtEEa87lFbQ3Cyj9raIfqw4ALJqP/VuUbKH6DuMaQac9XAdb+nqYNQAgmEEXevpgcQTrSFffTvlhskTIh136JHSvIWohQGIaQymNvEAwkcHH9phAPoMw4m/M9nN99+Py1OqEvpv+VwGOVehlD/yaDGM2ytpSG/foCcaGHNCKe2I6F8+p6Xt+txofR6fSoUSOV54iWiYxs4sAv279zKXiK71l5hJ2o/cmsk87XzZlBCWHLqIJcLA9Jq4EAibsTtsF8Zdj2mO5HWevPGCVFttx4GIZ3S2WoYCQe7bTFHAsfE+a3bnw27brcMJ9IcEZ1LYSFCunM/DEjrYGAPGEa8s7KakWDZ7CUa2B45lrR8eEFkSD7bC+5K8MytSCARxBJ/P4sTLNuVUwdZuyvUETlJSq0EDyUQSAI9Elmt8U/ua7pa+wYjh+1I7V7YhLBCyDcYSP6nNpCpPELp9uFhG33Q0rjyXzpE0bMoEKF8m+9rIJGBnxdG+vCBy70eUO0v3G1tXgvZigCk5nrAJgAEku/xH+yN2MOsZvrQF/1TbqLld0NpitiSCnsBIYGT2373SOYTOS22EUWXay5GhBBdRIgIazVYeYPNtj9EoPCzl9i4bdzHZQ23kQ4nRSJHlJKCQcqtktW2v/JvslVmuWH0BYePll5zCqT8RbSAsOTVQOk2dUZw+0EECv9NZhhhNzLGV3xOhNs+Ii+KnlEqFciTciti5Z9M/Jzz+9qlueNHc8grXhhpUSda9yDXgwRSmbyQn+nffBK38H/pzfj6rtZ4ZPuvapEVfVpSMxAj0EcKpRpnKaKXNbx01HBE6bRa38YslKJqHe2S54N03KsiyWY2RxzHNjIMsWmNtfBQ2/3S168t2CZFM4BwIH0KAKlMXNt7i2Q+hX+dSK/LzoJNv/btjz8XzJTL340PEZrdVsQ7gNwN/8lGUq3JIYSB7Nvnfa311x+Zv7t7/3hKGlEA3wankbwmG0k1pwv70IjWPWsEv/j3xsbGVzzo1mbjDCPk22figQR6ba/JZv5c50toNW2s1bYOalo7Mz6+8de3sfN4ESFLEt+UwBbJY6qZI79DqvWSyzbLaumvG5nMxuTpphrNH8zgQwrQSpov4nH4NxtI7hkj8jD76tD+7YWN8UxmcvHt94Ia1h+m8aSmcCCBZPPWRpJZjT2HtPd70YP7R8aGVmv9WclkMuOVyslmnJTkA1FIoLJ5m9nMn6mwx1m8318Yw5hwt82c+XevJlAooWCqPD6KM5iEa9s6Gf69IDLXIpwGsmVU/Ddt/YKaNdY4W7tX2lyexJAy4xPLV0txUZJfiwZSuW6+iJcFCan895ip1jIbowf7nBOzu0pKKpwuZgxNLp4exeTf8qogI/CuW16qv/kDeZVf09oPzB6blWrGnKYejU/2KE0sH8cSTJLo3Aavj3BHRJrsAreBRF5kNJDZS0YY5S+M1khdejfRhYT8e/xk0/peexFIeN+WI6/hXv2JHTnePaNprcNL9kVZ5rgvqceGdXeD6fH3VNTBJBxI5Xmz53U3JNIdud33gM8+si432iUdtrq5XDEhIf8ev1oK7W/5sXVH0JGAIbl3SKQ74l2xDjExvlb7CKYQSToBoYT9+92RFKV/S4KlDdxo494hkUFE8PaZXfqg1aPlSQAJNwOR+rck2COtm794wQ0RsWzfdxYbyluHWbVArLvr33iYi4qSfF9s/geLNjfTJpbt520OgGp161FLpWMq3/SUi86/m2KVbYpstd1Mm3SQ7GHNNYxY20d16TEdSnowReTf8kshSGA/4tZFEsvmXLPuFkYfWXsjSbqyhhIe5iLxb9GBZM8c2dxM2/xRgpZd4xy5uklbd7dlensc/sgrC7aR5BVcGJnuLmbZ/EW/VDhZtEEy9ichp5y8IgSJnNN2KWxmWRO8R52daobAAGfx76NQ/Vsw2cqvzWNwLmykrIndXWyvahDS0jurdfdaplD3J2KVDdw/4lzYyCQiVtZ2HTf99ABHV7kQV5Zi8wgobM7TCCn9z0UQ2RpIq9TNtxUWJCPlQqpy8oFQG7nnsfiT0i9mR65n+JldQC/lMuFMKYLDf85j8Td/jth7ZjjaUVfWAQ4qpJQTu4wEXGPjiRH/YghHXXg58SgVTpnWbaRc5XQpcMbJe0KMyMTmyKjXHomVfq+XQajfK9xQQo3lcdCGSaxDIifZHBukgO2R56tpGAMc0MTjpWCQ5E8ipg3uQnJqkAgjofbIqYOkhbqACse6cSgtbwaCJGbaYBXpxIi0kELtUc3H5TT8LgBpPBMskoTOaoOTtU5NJGEk8KZriJH1r0I6SUqdLHJDafJtMOMWQASbSCdGpM3+R4TRLvuAeSqxdgE9TzoOAkkSKWzgHJtTo20y8vjGz7Ty//i85sihCxh/GwCR2J4NrP09MeK9K4QzI/9XQKpHk5xQWgziSGLF3xsjEt/PRRjd9H/tmrr0jrFWwsl2FITRDRFG5BYkp4ENMMr7V03k+j5J/c4c4BaDlH/5fjnnW1Pk0lFvjP53U0Ce2yNK7IaysiSOCDVINwR04IkReA8WIQn+RpK9oRx/F6j4S7KIyNM9MYpXqKG0hNJiEDsKrEFkpM8msMBVTmO+KNdyOIPICLvSScXMuMpjPx17+HJi1M//eZK6dLU8UZmcnKxUTgr9zDSvda0fklR18/jq5Op78C1bQA0uo5SOSVVjuCbQRQPNaEDkxKgkJcLq6x8hT5QoUaJEiRIlSpQoUaJEiRIlSpToh9P/Aaj/OvCGEa8NAAAAAElFTkSuQmCC" />
      <Card.Body id='body'>
        <Card.Title>Low Difficulty</Card.Title>
        <Card.Text>
         20 Low Difficulty  Questions 
        </Card.Text>
        <Button variant="primary" onClick={()=>navigate("/quiz")}>Start Now</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://www.b4x.com/android/forum/attachments/difficulty-medium-png.135107/" />
      <Card.Body id='body2'>
        <Card.Title>Medium Difficulty</Card.Title>
        <Card.Text>
            40 Medium Difficulty  Question 
        </Card.Text>
        <Button variant="primary" onClick={()=>navigate("/mid")}>Start Now</Button>
      </Card.Body>
    </Card>
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://www.b4x.com/android/forum/attachments/difficulty-high-png.135101/" />
      <Card.Body id='body3'>
        <Card.Title>high Difficulty</Card.Title>
        <Card.Text>
          60 High Difficulty   Question 
        </Card.Text>
        <Button variant="primary" onClick={()=>navigate("/hard")}>Start Now</Button>
      </Card.Body>
    </Card>
    

        </div>

    </div>
  )
}

export default Diff