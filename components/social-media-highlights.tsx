"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  MessageCircle,
  Hash,
  ExternalLink,
  RefreshCw,
  Play,
  Instagram,
  Facebook,
} from "lucide-react"

// Mock data for social media monitoring
const trendingKeywords = [
  { keyword: "#CycloneIndia", mentions: 2847, change: 45, sentiment: "negative" },
  { keyword: "#MonsoonAlert", mentions: 1892, change: 23, sentiment: "neutral" },
  { keyword: "#CoastalFloodIndia", mentions: 1234, change: 67, sentiment: "negative" },
  { keyword: "#IndianOcean", mentions: 923, change: 12, sentiment: "neutral" },
  { keyword: "#TsunamiWarningIndia", mentions: 687, change: -8, sentiment: "negative" },
  { keyword: "#BeachSafetyIndia", mentions: 523, change: 15, sentiment: "positive" },
]

const socialPosts = [
  {
    id: 1,
    platform: "X",
    author: "@rajesh_mumbai",
    content:
      "Guys the waves at Marine Drive are INSANE right now! Water is coming up to the road. Don't come here if you don't have to. Cars are getting stuck! #MumbaiRains #MarineDrive",
    timestamp: "2 minutes ago",
    engagement: { likes: 847, retweets: 392, replies: 134 },
    sentiment: "negative",
    verified: false,
  },
  {
    id: 2,
    platform: "Facebook",
    author: "Priya Sharma",
    content:
      "OMG the beach at Goa is so scary today! The lifeguard told everyone to get out of the water. Waves are like 10 feet high and the current is pulling people out. Please be careful if you're here! 😰",
    timestamp: "15 minutes ago",
    engagement: { likes: 567, shares: 234, comments: 89 },
    sentiment: "negative",
    verified: false,
  },
  {
    id: 3,
    platform: "Instagram",
    author: "@chennai_surfer_dude",
    content:
      "Bro the waves in Chennai today are mental! 🌊 Never seen anything like this. All the fishing boats are coming back to shore. Something big is happening in the ocean. Stay safe everyone! #ChennaiBeach #BigWaves",
    timestamp: "1 hour ago",
    engagement: { likes: 1234, comments: 245 },
    sentiment: "neutral",
    verified: false,
  },
  {
    id: 4,
    platform: "YouTube",
    author: "Kerala Beach Vlogs",
    content:
      "LIVE: Massive waves hitting Kochi beach right now! This is the biggest I've ever seen during monsoon. Local fishermen are saying this is unusual. Everyone please stay away from the water! 🌊⚠️",
    timestamp: "2 hours ago",
    engagement: { views: 15000, likes: 800, comments: 156 },
    sentiment: "negative",
    verified: false,
  },
  {
    id: 5,
    platform: "X",
    author: "@kolkata_weather_guy",
    content:
      "Water level rising fast near Digha beach. My family had to move our car 3 times already! Roads are flooding and people are leaving the area. This is not normal for this time of year. #KolkataFloods #DighaBeach",
    timestamp: "3 hours ago",
    engagement: { likes: 289, retweets: 145, replies: 67 },
    sentiment: "negative",
    verified: false,
  },
  {
    id: 6,
    platform: "Facebook",
    author: "Amit Desai",
    content:
      "Just saw a tourist almost get pulled out by the current at Calangute beach. The lifeguards are doing an amazing job but please listen to them when they say don't go in the water. It's really dangerous today!",
    timestamp: "4 hours ago",
    engagement: { likes: 423, shares: 178, comments: 92 },
    sentiment: "neutral",
    verified: false,
  },
]

const sentimentData = [
  { platform: "X", positive: 15, neutral: 45, negative: 40 },
  { platform: "Facebook", positive: 25, neutral: 55, negative: 20 },
  { platform: "Instagram", positive: 35, neutral: 50, negative: 15 },
  { platform: "YouTube", positive: 20, neutral: 35, negative: 45 },
]

export function SocialMediaHighlights() {
  const [sourceFilter, setSourceFilter] = useState("all")

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-500 text-white"
      case "negative":
        return "bg-destructive text-destructive-foreground"
      case "neutral":
        return "bg-blue-500 text-white"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "YouTube":
        return <Play className="h-4 w-4" />
      case "Instagram":
        return <Instagram className="h-4 w-4" />
      case "Facebook":
        return <Facebook className="h-4 w-4" />
      case "X":
        return <MessageCircle className="h-4 w-4" />
      default:
        return <MessageCircle className="h-4 w-4" />
    }
  }

  const handleRefresh = () => {
    console.log("[v0] Refreshing social media data...")
    // In a real app, this would fetch fresh data from the API
    alert("Social media data refreshed successfully!")
    // Simulate refresh by reloading component state
    setSourceFilter("all")
  }

  const filteredPosts =
    sourceFilter === "all"
      ? socialPosts
      : socialPosts.filter((post) => {
          switch (sourceFilter) {
            case "instagram":
              return post.platform === "Instagram"
            case "twitter":
              return post.platform === "X"
            case "facebook":
              return post.platform === "Facebook"
            case "youtube":
              return post.platform === "YouTube"
            default:
              return true
          }
        })

  const filteredSentimentData =
    sourceFilter === "all"
      ? sentimentData
      : sentimentData.filter((platform) => {
          switch (sourceFilter) {
            case "instagram":
              return platform.platform === "Instagram"
            case "twitter":
              return platform.platform === "X"
            case "facebook":
              return platform.platform === "Facebook"
            case "youtube":
              return platform.platform === "YouTube"
            default:
              return true
          }
        })

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 pb-4">
          <div>
            <CardTitle className="text-balance">Social Media Monitoring</CardTitle>
            <CardDescription>Real-time social media insights and trending topics across India</CardDescription>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">X</SelectItem>
                <SelectItem value="facebook">Facebook</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleRefresh} className="w-full sm:w-auto bg-transparent">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="keywords" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="keywords" className="text-xs sm:text-sm">
                Keywords
              </TabsTrigger>
              <TabsTrigger value="posts" className="text-xs sm:text-sm">
                User Posts
              </TabsTrigger>
              <TabsTrigger value="sentiment" className="text-xs sm:text-sm">
                Sentiment
              </TabsTrigger>
            </TabsList>

            <TabsContent value="keywords" className="space-y-4">
              <div className="space-y-3">
                {trendingKeywords.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border rounded-lg space-y-2 sm:space-y-0"
                  >
                    <div className="flex items-center space-x-3">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{item.keyword}</p>
                        <p className="text-sm text-muted-foreground">{item.mentions} mentions</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end space-x-2">
                      <Badge className={getSentimentColor(item.sentiment)}>{item.sentiment}</Badge>
                      <div className="flex items-center space-x-1">
                        {item.change > 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-destructive" />
                        )}
                        <span className={`text-sm ${item.change > 0 ? "text-green-500" : "text-destructive"}`}>
                          {item.change > 0 ? "+" : ""}
                          {item.change}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="posts" className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                <h3 className="text-lg font-semibold">User Posts</h3>
                <span className="text-sm text-muted-foreground">
                  {filteredPosts.length} posts {sourceFilter !== "all" && `from ${sourceFilter}`}
                </span>
              </div>

              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <div key={post.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        {getPlatformIcon(post.platform)}
                        <span className="font-medium">{post.author}</span>
                        <Badge className={getSentimentColor(post.sentiment)}>{post.sentiment}</Badge>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end space-x-2">
                        <span className="text-sm text-muted-foreground">{post.timestamp}</span>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{post.content}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      {post.platform === "X" && (
                        <>
                          <span>{post.engagement.likes} likes</span>
                          <span>{post.engagement.retweets} retweets</span>
                          <span>{post.engagement.replies} replies</span>
                        </>
                      )}
                      {post.platform === "Facebook" && (
                        <>
                          <span>{post.engagement.likes} likes</span>
                          <span>{post.engagement.shares} shares</span>
                          <span>{post.engagement.comments} comments</span>
                        </>
                      )}
                      {post.platform === "Instagram" && (
                        <>
                          <span>{post.engagement.likes} likes</span>
                          <span>{post.engagement.comments} comments</span>
                        </>
                      )}
                      {post.platform === "YouTube" && (
                        <>
                          <span>{post.engagement.views} views</span>
                          <span>{post.engagement.likes} likes</span>
                          <span>{post.engagement.comments} comments</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="sentiment" className="space-y-4">
              <div className="space-y-4">
                {filteredSentimentData.map((platform, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-1 sm:space-y-0">
                      <div className="flex items-center space-x-2">
                        {getPlatformIcon(platform.platform)}
                        <span className="font-medium">{platform.platform}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {platform.positive + platform.neutral + platform.negative} posts analyzed
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm space-y-1 sm:space-y-0">
                        <span className="text-green-500">Positive ({platform.positive}%)</span>
                        <span className="text-blue-500">Neutral ({platform.neutral}%)</span>
                        <span className="text-destructive">Negative ({platform.negative}%)</span>
                      </div>
                      <div className="flex h-2 rounded-full overflow-hidden">
                        <div className="bg-green-500" style={{ width: `${platform.positive}%` }} />
                        <div className="bg-blue-500" style={{ width: `${platform.neutral}%` }} />
                        <div className="bg-destructive" style={{ width: `${platform.negative}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
